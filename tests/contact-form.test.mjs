import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';

const source = await readFile(new URL('../src/components/ContactPage.astro', import.meta.url), 'utf8');
const script = ts.transpile(source.match(/<script>([\s\S]*?)<\/script>/)[1], { target: ts.ScriptTarget.ES2022 });
const i18nSource = await readFile(new URL('../src/data/i18n.ts', import.meta.url), 'utf8');
const i18nModule = { exports: {} };
vm.runInNewContext(ts.transpile(i18nSource, { module: ts.ModuleKind.CommonJS }), { exports: i18nModule.exports });
const { translations } = i18nModule.exports;

function createForm(fetchResponse, locale = 'tr') {
  const fields = new Map([['name', ''], ['email', ''], ['subject', ''], ['message', 'Bir ziyaretçinin mesajı.'], ['_honey', '']]);
  const status = { hidden: true, dataset: {}, textContent: '', removeAttribute() {}, focus() {} };
  const button = { disabled: false, textContent: 'Mesajı gönder' };
  const message = { get value() { return fields.get('message'); }, validation: '', setCustomValidity(value) { this.validation = value; }, addEventListener() {} };
  const requests = [];
  let onSubmit;
  let resets = 0;
  const form = {
    dataset: { endpoint: 'https://formsubmit.co/ajax/test@example.com', messages: JSON.stringify(translations[locale].form) },
    querySelector(selector) { return ({ '.form-status': status, 'button[type="submit"]': button, '#message-body': message })[selector]; },
    addEventListener(type, callback) { if (type === 'submit') onSubmit = callback; },
    reportValidity() { return !message.validation; },
    setAttribute() {}, removeAttribute() {},
    reset() { resets++; for (const key of fields.keys()) fields.set(key, ''); },
  };
  vm.runInNewContext(script, {
    document: { querySelector: () => form },
    FormData: class { get(name) { return fields.get(name); } },
    fetch: async (url, options) => { requests.push({ url, payload: JSON.parse(options.body) }); return fetchResponse(); },
    AbortController, Error,
    window: { setTimeout, clearTimeout },
  });
  return { fields, status, button, requests, message, submit: () => onSubmit({ preventDefault() {} }), get resets() { return resets; } };
}

const response = (result, ok = true) => ({ ok, json: async () => result });

test('anonymous message omits email and resets only after acceptance', async () => {
  const form = createForm(() => response({ success: 'true', message: 'Thanks! Form submitted successfully.' }));
  await form.submit();
  assert.equal(form.requests[0].payload.email, undefined);
  assert.equal(form.requests[0].payload.name, 'İsimsiz ziyaretçi');
  assert.equal(form.status.dataset.state, 'success');
  assert.equal(form.resets, 1);
  assert.equal(form.button.disabled, false);
});

test('optional reply email is sent when supplied', async () => {
  const form = createForm(() => response({ success: true }));
  form.fields.set('email', 'visitor@example.com');
  form.fields.set('subject', 'Uygulama hakkında');
  await form.submit();
  assert.equal(form.requests[0].payload.email, 'visitor@example.com');
  assert.equal(form.requests[0].payload._subject, 'Kişisel site: Uygulama hakkında');
});

for (const success of [true, false]) {
  test(`activation response never claims delivery (success=${success})`, async () => {
    const form = createForm(() => response({ success, message: 'Please check your email to activate this form.' }));
    await form.submit();
    assert.equal(form.status.dataset.state, 'error');
    assert.match(form.status.textContent, /etkinleştirilmemiş/);
    assert.equal(form.resets, 0);
    assert.equal(form.fields.get('message'), 'Bir ziyaretçinin mesajı.');
  });
}

test('HTTP failure preserves message and enables retry', async () => {
  const form = createForm(() => response({ success: false }, false));
  await form.submit();
  assert.equal(form.status.dataset.state, 'error');
  assert.equal(form.resets, 0);
  assert.equal(form.button.disabled, false);
});

test('network failure preserves message', async () => {
  const form = createForm(() => { throw new Error('offline'); });
  await form.submit();
  assert.equal(form.status.dataset.state, 'error');
  assert.equal(form.resets, 0);
});

test('whitespace-only message never reaches the service', async () => {
  const form = createForm(() => response({ success: true }));
  form.fields.set('message', '                 ');
  await form.submit();
  assert.equal(form.requests.length, 0);
  assert.match(form.message.validation, /10 karakter/);
});

test('second submission is ignored while a request is pending', async () => {
  let finish;
  const form = createForm(() => new Promise(resolve => { finish = resolve; }));
  const pending = form.submit();
  await form.submit();
  assert.equal(form.requests.length, 1);
  finish(response({ success: true }));
  await pending;
  assert.equal(form.button.disabled, false);
});

test('English form uses English validation, submission feedback and email subject', async () => {
  const form = createForm(() => response({ success: true }), 'en');
  form.fields.set('message', '   ');
  await form.submit();
  assert.equal(form.message.validation, translations.en.form.validation);
  assert.equal(form.requests.length, 0);
  form.fields.set('message', 'Hello, a message about your apps.');
  form.fields.set('subject', 'Your apps');
  await form.submit();
  assert.equal(form.requests[0].payload.name, 'Anonymous visitor');
  assert.equal(form.requests[0].payload._subject, 'Personal website: Your apps');
  assert.equal(form.status.textContent, translations.en.form.success);
  assert.equal(form.button.textContent, 'Send message ↗');
});

test('English delivery errors keep the message and show English feedback', async () => {
  const form = createForm(() => response({ success: false }, false), 'en');
  await form.submit();
  assert.equal(form.status.textContent, translations.en.form.failure);
  assert.equal(form.resets, 0);
});
