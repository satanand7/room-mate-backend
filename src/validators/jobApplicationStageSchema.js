import Joi from "joi";

const jobApplicationStageSchema = Joi.object({
    name: Joi.string().required(),
    status: Joi.string().required(),
    interviewerName: Joi.string().allow(""),
    scheduledAt: Joi.string().required(),
    interviewDuration: Joi.number().required(),
    feedback: Joi.string().allow("")
});

export default jobApplicationStageSchema;