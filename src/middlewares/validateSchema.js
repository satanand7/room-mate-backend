export default function validateSchema(schema) {
    return (req, res, next) => {
        const result = schema.validate(req.body, { abortEarly: false });

        if (result.error) {
            return res.status(400).json({
                message: 'Validation error',
                errors: result.error.details.map((e) => e.message)
            });
        }

        req.validatedBody = result.value; // optional


        next();
    };
}