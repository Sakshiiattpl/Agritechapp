import HelpSupportApi from "../api/helpSupport.api";

const HelpSupportService = {
  getHelpSupport() {
    return HelpSupportApi.getHelpSupport();
  },
};

export default HelpSupportService;