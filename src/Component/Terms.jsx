import React from 'react';

const Terms = () => {
    return (
        <div className="p-8 space-y-6">
            <div className="bg-white shadow-lg rounded-2xl p-6">
                <h2 className="text-2xl text-red-400 font-bold mb-4">Terms & Conditions</h2>
                <p className="text-gray-700 mb-2">
                    Welcome to our Freelance Task Marketplace. By using our platform, you agree to the following terms:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                    <li>Users must provide accurate and truthful information during registration.</li>
                    <li>All transactions must be conducted through the platform's secure payment system.</li>
                    <li>We are not responsible for disputes between freelancers and clients but will assist with mediation if necessary.</li>
                    <li>Intellectual property rights of the delivered work remain with the freelancer unless otherwise agreed upon.</li>
                    <li>Misuse of the platform, including fraudulent activities, will result in account suspension or termination.</li>
                </ul>

                <h3 className="text-xl text-red-400 font-bold mt-6 mb-2">Privacy Policy:</h3>
                <p className="text-gray-700 mb-2">
                    We prioritize your privacy. All personal information collected is used solely for platform-related purposes and is protected under our data protection policies.
                </p>

                <h3 className="text-xl text-red-400 font-bold mt-6 mb-2">Payment Terms:</h3>
                <p className="text-gray-700 mb-2">
                    Payments are securely processed through our integrated system. Freelancers receive payments after project completion and client approval.
                </p>

                <h3 className="text-xl text-red-400 font-bold mt-6 mb-2">Dispute Resolution:</h3>
                <p className="text-gray-700 mb-2">
                    In case of disputes, both parties are encouraged to resolve the matter amicably. If unresolved, our support team will mediate the issue.
                </p>

                <h3 className="text-xl text-red-400 font-bold mt-6 mb-2">Account Suspension & Termination:</h3>
                <p className="text-gray-700 mb-2">
                    Violating platform rules may result in suspension or permanent termination of the account.
                </p>

                <p className="text-gray-700 mt-4">
                    For more detailed information, please contact our support team.
                </p>
            </div>
        </div>
    );
};

export default Terms;