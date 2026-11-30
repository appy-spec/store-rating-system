const ownerModel = require("../models/owner.model");

const getDashboard = async (ownerId) => {
  const stores = await ownerModel.getOwnerStore(ownerId);

  if (!stores || stores.length === 0) {
    throw new Error("Store not found.");
  }

  const dashboard = await Promise.all(
    stores.map(async (store) => {
      const averageRating = await ownerModel.getAverageRating(store.id);
      
      return {
        ...store,
        averageRating,
      };
    })
  );

  return dashboard;
};

const getRatings = async (ownerId) => {
  return await ownerModel.getUsersWhoRated(ownerId);
};

module.exports = {
  getDashboard,
  getRatings
};
