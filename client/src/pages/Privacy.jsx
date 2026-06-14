import PageLayout from '../components/common/PageLayout'

const Privacy = () => {
    return (
        <PageLayout title="Privacy Policy" description="How we protect your data">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Information We Collect</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        We collect information you provide directly to us, such as when you create an account,
                        update your profile, or contact support. This may include your name, email address,
                        and project data you choose to store on our platform.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">How We Use Your Information</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        We use your information to provide, maintain, and improve our services,
                        to communicate with you about updates, and to protect against fraud or abuse.
                        We never sell your personal data to third parties.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Data Security</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        We implement industry-standard security measures to protect your data,
                        including encryption at rest and in transit. Your passwords are hashed
                        and never stored in plain text.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Your Rights</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        You have the right to access, correct, or delete your personal data.
                        You can manage most of your information through your account settings
                        or by contacting our support team.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Cookies</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        We use cookies to authenticate users, remember preferences, and analyze
                        platform usage. You can control cookie settings through your browser.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Contact Us</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        If you have questions about this Privacy Policy, please contact us at
                        privacy@projectflow.com
                    </p>
                </div>

                <div className="text-center text-white/30 text-xs pt-4">
                    Last updated: December 2024
                </div>
            </div>
        </PageLayout>
    )
}

export default Privacy