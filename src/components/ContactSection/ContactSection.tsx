import { motion } from "framer-motion";
import { Phone, Mail, Instagram, MapPin, MessageCircle, Send } from "lucide-react";

export const ContactSection = () => {
    const contactInfo = [
        {
            icon: <Phone className="w-6 h-6" />,
            label: "WhatsApp / SMS / Call",
            value: "+62 831-3610-0886",
            link: "https://wa.me/6283136100886",
            color: "from-green-500 to-green-600"
        },
        {
            icon: <Instagram className="w-6 h-6" />,
            label: "Instagram",
            value: "@thebandturan",
            link: "https://instagram.com/thebandturan",
            color: "from-purple-500 to-pink-500"
        },
        {
            icon: <Mail className="w-6 h-6" />,
            label: "Email",
            value: "bandthesabotage@gmail.com",
            link: "mailto:bandthesabotage@gmail.com",
            color: "from-red-500 to-orange-500"
        },
        {
            icon: <MapPin className="w-6 h-6" />,
            label: "Base Location",
            value: "Bandung Selatan",
            link: null,
            color: "from-blue-500 to-cyan-500"
        }
    ];

    return (
        <motion.section
            id="contact"
            className="py-16 px-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-2"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                        <span className="text-red-500">HUBUNGI</span> KAMI
                    </h2>
                    <p className="text-muted-foreground text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        Jika ingin bersenang-senang bersama kami, hubungi!
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mx-auto mt-4"></div>
                </motion.div>

                {/* Main Content */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Contact Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="grid sm:grid-cols-2 gap-4"
                    >
                        {contactInfo.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.02, y: -5 }}
                            >
                                {item.link ? (
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block p-5 bg-gradient-to-br from-card to-card/50 rounded-2xl 
                    border border-border hover:border-red-500/30 transition-all duration-300 group h-full"
                                    >
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} 
                    flex items-center justify-center text-white mb-3 
                    group-hover:scale-110 transition-transform`}>
                                            {item.icon}
                                        </div>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                                            {item.label}
                                        </p>
                                        <p
                                            className="text-foreground font-semibold group-hover:text-red-500 transition-colors text-sm break-words"
                                            style={{ fontFamily: "'Poppins', sans-serif" }}
                                        >
                                            {item.value}
                                        </p>
                                    </a>
                                ) : (
                                    <div className="p-5 bg-gradient-to-br from-card to-card/50 rounded-2xl 
                  border border-border h-full">
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} 
                    flex items-center justify-center text-white mb-3`}>
                                            {item.icon}
                                        </div>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                                            {item.label}
                                        </p>
                                        <p
                                            className="text-foreground font-semibold text-sm"
                                            style={{ fontFamily: "'Poppins', sans-serif" }}
                                        >
                                            {item.value}
                                        </p>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Right - CTA Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="relative group"
                    >
                        {/* Glow Effect */}
                        <div className="absolute -inset-2 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 
            rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

                        <div className="relative p-8 bg-gradient-to-br from-red-600 to-red-700 rounded-3xl 
            shadow-2xl text-white overflow-hidden">
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute inset-0" style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath fill-rule='evenodd' d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                                }}></div>
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <MessageCircle className="w-8 h-8" />
                                    <h3
                                        className="text-2xl md:text-3xl font-bold"
                                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                                    >
                                        INGIN BOOK KAMI?
                                    </h3>
                                </div>

                                <p
                                    className="text-white/90 mb-6 leading-relaxed"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    Kami siap menghibur di acara Anda! Festival, pensi, event komunitas,
                                    atau private party - The Bandturan siap mengguncang panggung dengan
                                    energi Rock N Roll yang membakar!
                                </p>

                                <div className="space-y-3 mb-6">
                                    <p className="flex items-center gap-2 text-white/80 text-sm">
                                        <span className="w-2 h-2 rounded-full bg-green-400"></span>
                                        Festival Musik & Konser
                                    </p>
                                    <p className="flex items-center gap-2 text-white/80 text-sm">
                                        <span className="w-2 h-2 rounded-full bg-green-400"></span>
                                        Event Sekolah & Kampus
                                    </p>
                                    <p className="flex items-center gap-2 text-white/80 text-sm">
                                        <span className="w-2 h-2 rounded-full bg-green-400"></span>
                                        Event Komunitas & Private
                                    </p>
                                </div>

                                <motion.a
                                    href="https://wa.me/6283136100886?text=Halo%20The%20Bandturan!%20Saya%20ingin%20booking%20untuk%20acara..."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-red-600 
                  font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    <Send className="w-5 h-5" />
                                    Hubungi via WhatsApp
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Footer Note */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-16 pt-8 border-t border-border"
                >
                    <p
                        className="text-muted-foreground text-sm"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        © 2024 <span className="text-red-500 font-semibold">The Bandturan</span>.
                        Rock N Roll Band dari Bandung Selatan.
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                        "TURAN" - Mentalitas Kuat, Berjuang untuk Kemajuan
                    </p>
                </motion.div>
            </div>
        </motion.section>
    );
};
