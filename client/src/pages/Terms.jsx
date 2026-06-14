import PageLayout from '../components/common/PageLayout'

const Terms = () => {
    return (
        <PageLayout title="Terms of Service" description="Our terms and conditions">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        By accessing or using ProjectFlow, you agree to be bound by these Terms of Service.
                        If you disagree with any part of the terms, you may not access our service.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">2. User Accounts</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        You are responsible for maintaining the security of your account and password.
                        ProjectFlow cannot and will not be liable for any loss or damage from your
                        failure to comply with this security obligation.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">3. Acceptable Use</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        You may not use ProjectFlow for any illegal or unauthorized purpose.
                        You must not violate any laws in your jurisdiction, including copyright laws.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">4. Payment Terms</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        If you purchase a subscription, you agree to pay all fees associated with your account.
                        Fees are non-refundable except as required by law.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">5. Termination</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        We may terminate or suspend your account immediately, without prior notice,
                        for conduct that we believe violates these Terms or is harmful to other users.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">6. Changes to Terms</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        We reserve the right to modify these terms at any time. We will notify users
                        of any material changes via email or through our platform.
                    </p>
                </div>

                <div className="text-center text-white/30 text-xs pt-4">
                    Last updated: December 2024
                </div>
            </div>
        </PageLayout>
    )
}

export default Terms