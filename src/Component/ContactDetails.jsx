import React from 'react';

const ContactDetails = () => {
    return (
        <div className="p-8">
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center  space-y-10">
                <div>
                    <h2 className="text-2xl text-red-400 font-bold mb-4">Contact Details</h2>
                    <p className="text-gray-700 mb-2">For any inquiries, reach out to us at:</p>
                    <ul className="pl-5 space-y-1">
                        <li>Email: support@freelancify.com</li>
                        <li>Phone: +880 1234 567 890</li>
                        <li>Address: 123 Freelancify Avenue, Dhaka, Bangladesh</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl text-red-400 font-bold mt-6 mb-2">Business Hours:</h3>
                    <ul className="pl-5 space-y-1">
                        <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
                        <li>Saturday: 10:00 AM - 4:00 PM</li>
                        <li>Sunday: Closed</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl text-red-400 font-bold mt-6 mb-2">Support Channels:</h3>
                    <ul className="pl-5 space-y-1">
                        <li>Live Chat: Available during business hours</li>
                        <li>Support Ticket: Response within 24 hours</li>
                        <li>Social Media: Facebook, Twitter, LinkedIn</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ContactDetails;