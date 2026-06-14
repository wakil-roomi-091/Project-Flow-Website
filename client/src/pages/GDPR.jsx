import PageLayout from '../components/common/PageLayout'

const GDPR = () => {
    return (
        <PageLayout title="GDPR Compliance" description="Your data rights under GDPR">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Your Rights Under GDPR</h2>
                    <ul className="space-y-2 text-white/50 text-sm">
                        <li>✓ Right to access your personal data</li>
                        <li>✓ Right to rectification of inaccurate data</li>
                        <li>✓ Right to erasure (right to be forgotten)</li>
                        <li>✓ Right to restrict processing</li>
                        <li>✓ Right to data portability</li>
                        <li>✓ Right to object to processing</li>
                    </ul>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Data Processing</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        ProjectFlow acts as a data processor for your project data and a data controller
                        for your account information. We process data only as necessary to provide our services.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Data Retention</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        We retain your personal data for as long as your account is active.
                        Upon account deletion, we delete or anonymize your data within 30 days.
                    </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Data Protection Officer</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        Contact our DPO at dpo@projectflow.com for any GDPR-related inquiries.
                    </p>
                </div>
            </div>
        </PageLayout>
    )
}

export default GDPR