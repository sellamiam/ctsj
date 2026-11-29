const { Router } = require("express");
const {
  submitVolunteerProfile,
  checkVolunteerEmail,
  syncProjectWebhook,
} = require("../cloud_functions_sample");
const router = Router();

router.post("/submit-profile", submitVolunteerProfile);
router.post("/check-email", checkVolunteerEmail);
router.post("/sync-project", syncProjectWebhook);

module.exports = {
  router,
};
