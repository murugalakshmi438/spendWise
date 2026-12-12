import Income from "../models/Income.js";
import Expense from "../models/Expense.js";


export const getTransactions = async (req, res) => {

    try {

        // Get all income records of logged-in user
        const incomes = await Income.find({
            user: req.user.id
        });


        // Get all expense records of logged-in user
        const expenses = await Expense.find({
            user: req.user.id
        });



        // Convert income data into transaction format
        const incomeTransactions = incomes.map((income)=>{

            return {
                id: income._id,
                type: "Income",
                amount: income.amount,
                category: income.category,
                description: income.description,
                date: income.date
            };

        });



        // Convert expense data into transaction format
        const expenseTransactions = expenses.map((expense)=>{

            return {
                id: expense._id,
                type: "Expense",
                amount: expense.amount,
                category: expense.category,
                description: expense.description,
                date: expense.date
            };

        });



        // Combine income + expense
        const transactions = [
            ...incomeTransactions,
            ...expenseTransactions
        ];



        // Sort latest transaction first
        transactions.sort((a,b)=>{

            return new Date(b.date) - new Date(a.date);

        });



        res.status(200).json(transactions);



    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};