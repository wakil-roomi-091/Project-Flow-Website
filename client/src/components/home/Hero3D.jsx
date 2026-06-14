const Hero3D = () => {
    return (
        <div className="absolute inset-0 -z-10">
            {/* Simple gradient background instead of canvas animation */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a2a] via-[#1a0a2a] to-[#0a0a1a]" />

            {/* Static aurora effect - no animation */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

            {/* Simple noise overlay */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noise)" opacity="0.4"/%3E%3C/svg%3E")' }} />
        </div>
    )
}

export default Hero3D