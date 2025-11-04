class PUBLIC_DATA {
  static port = process.env.PORT || 4000;
  static mongo_uri =
    process.env.MONGO_URI || `mongodb://localhost:27017/ims-db`;
}

module.exports = {
  PUBLIC_DATA,
};
