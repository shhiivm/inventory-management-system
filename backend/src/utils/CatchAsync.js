const CatchAsync = (fn) => (req, res, next) => {
  return Promise.resolve(fn(req, res, next)).catch((err) => {
    console.log("Error in CatchAsync", err);
    next(err);
  });
};

module.exports = CatchAsync;
