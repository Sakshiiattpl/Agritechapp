import {
  CONTACT,
  FAQS,
  SUPPORT_OPTIONS,
} from "../data/helpSupport.data";

const HelpSupportApi = {
  async getHelpSupport() {
    return Promise.resolve({
      supportOptions: SUPPORT_OPTIONS,
      faqs: FAQS,
      contact: CONTACT,
    });
  },
};

export default HelpSupportApi;