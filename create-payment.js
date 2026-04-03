const axios = require('axios');

// Replace these with your actual YooKassa credentials
const SHOP_ID = 'your_shop_id';
const CURRENCY = 'RUB'; // or any other supported currency
const SECRET_KEY = 'your_secret_key';

exports.handler = async (event, context) => {
    const { amount, description } = JSON.parse(event.body);

    if (!amount || !description) {
        return { statusCode: 400, body: JSON.stringify({ message: 'Amount and description are required.' }) };
    }

    const paymentData = {
        amount: {
            value: amount,
            currency: CURRENCY
        },
        confirmation: {
            type: 'redirect',
            return_url: 'https://your-site.com/thank-you'
        },
        description: description,
    };

    try {
        const response = await axios.post(`https://api.yookassa.ru/v3/payments`, paymentData, {
            headers: {
                'Authorization': `Basic ${Buffer.from(`${SHOP_ID}:${SECRET_KEY}`).toString('base64')}`,
                'Content-Type': 'application/json'
            }
        });

        return { statusCode: 200, body: JSON.stringify(response.data) };
    } catch (error) {
        console.error('Error creating payment:', error);
        return { statusCode: 500, body: JSON.stringify({ message: 'An error occurred while creating payment.' }) };
    }
};