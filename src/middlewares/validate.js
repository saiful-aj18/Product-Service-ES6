import { ZodError } from "zod";
import ApiError from "../utils/ApiError.js";

const formatZodIssues = (issues) => {
    return issues.map((issue) => {
        return {
            path: issue.path,
            message: issue.message
        }
    })
}

const validate = ({body}) => {
    return (req, res, next) => {
        try {
            if(body) {
                req.body = body.parse(req.body);
            }
            return next();
        } catch (error) {
            if(error instanceof ZodError) {
                return next(new ApiError(400, 'Validation Error', formatZodIssues(error.issues)));
            }

            return next(error);
        }
    }
}

export default validate;