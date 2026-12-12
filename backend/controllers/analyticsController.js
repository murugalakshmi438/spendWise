import Expense from "../models/Expense.js";
import Income from "../models/Income.js";


export const getAnalytics = async (req, res) => {

    try {

        // Get expenses of logged-in user
        const expenses = await Expense.find({
            user: req.user.id
        });


        // Category wise expense calculation

        const categoryData = {};

        expenses.forEach((expense)=>{

            if(categoryData[expense.category]){

                categoryData[expense.category] += expense.amount;

            }
            else{

                categoryData[expense.category] = expense.amount;

            }

        });



        // Convert object to array for chart

        const expenseByCategory = Object.keys(categoryData).map(
            (category)=>({

                category: category,
                amount: categoryData[category]

            })
        );



        // Income total

        const incomes = await Income.find({
            user:req.user.id
        });


        const totalIncome = incomes.reduce(
            (sum,income)=>sum + income.amount,
            0
        );



        // Expense total

        const totalExpense = expenses.reduce(
            (sum,expense)=>sum + expense.amount,
            0
        );



        res.status(200).json({

            expenseByCategory,

            incomeVsExpense:{
                income: totalIncome,
                expense: totalExpense
            }

        });



    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};