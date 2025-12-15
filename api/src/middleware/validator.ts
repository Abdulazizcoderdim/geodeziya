import { NextFunction, Request, Response } from "express";
import Joi from "joi";

const surveyPointSchema = Joi.object({
  x: Joi.number().required(),
  z: Joi.number().required(),
  offset: Joi.number().required(),
  designZ: Joi.number().required(),
});

const surveySchema = Joi.object({
  projectName: Joi.string().required().min(3).max(200),
  projectNumber: Joi.string().required().min(3).max(50),
  surveyDate: Joi.date().optional(),
  surveyor: Joi.string().required().min(3).max(100),
  location: Joi.string().optional().max(200),
  description: Joi.string().optional().max(1000),
  points: Joi.array().items(surveyPointSchema).min(2).required(),
});

export const validateSurvey = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { error } = surveySchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validatsiya xatosi",
      error: error.details[0].message,
    });
  }

  next();
};
