import { profile } from './profile';

export const contact = {
  recipient: profile.email,
  formAction: `https://formsubmit.co/${profile.email}`,
  ajaxEndpoint: `https://formsubmit.co/ajax/${profile.email}`,
};
