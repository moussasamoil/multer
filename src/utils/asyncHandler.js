const asyncHandler = (fun) => {
    return (req, res, next) => {
        try {
            fun(req, res, next)
        }
        catch (error) {
           return next(new Error(error))
        }
    }
}

export default asyncHandler;