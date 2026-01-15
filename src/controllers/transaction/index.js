import { Users, Transaction } from "../../models/index.js";

export const createTransaction = async (req, res) => {
  try {
    const { amount, transactionType, description, split } = req.body;

    // assuming logged-in user from auth middleware
    const createdBy = req.user.id;

    const splitDetails = [];

    for (const item of split) {
      let user = await Users.findOne({ email: item.email });
      console.log(user);
      if (!user) {
        user = await Users.create({
          email: item.email
        });
      }

      splitDetails.push({
        userId: user._id,
        amount: item.amount
      });
    }

    const transaction = await Transaction.create({
      createdBy,
      amount,
      transactionType,
      description,
      split: splitDetails
    });

    return res.status(201).json({
      success: true,
      message: "Transaction created successfully",
      data: transaction
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
  }
};
