import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, getWhatsAppUrl, services } from '../data/portfolioData';
import { Mail, MapPin, MessageCircle, Send, CheckCircle2, Github, Linkedin, Sparkles, ArrowRight } from 'lucide-react';
import { Reveal } from './motion/Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', service: services[0].title, message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const quickPrompts = [
    { label: 'Desarrollo web', msg: 'Hola, me interesa cotizar un desarrollo web moderno y responsivo.' },
    { label: 'Infraestructura de redes', msg: 'Hola, requiero asesoría para infraestructura de redes (OLT/GPON, MikroTik y monitoreo de tráfico).' },
    { label: 'Soporte TI', msg: 'Hola, busco soporte técnico especializado y optimización de bases de datos.' },
    { label: 'Power BI', msg: 'Hola, me gustaría implementar un dashboard en Power BI para mi negocio.' },
  ];

  const dispatchToWhatsApp = () => {
    const formattedMsg = `Hola, te escribo desde la web:\n• Nombre: ${formData.name || 'Interesado'}\n• Correo: ${formData.email || 'No especificado'}\n• Servicio: ${formData.service}\n• Mensaje: ${formData.message || 'Deseo cotizar servicios de TI.'}`;
    window.open(getWhatsAppUrl(formattedMsg), '_blank');
  };

  const buildMessage = () =>
    `Nombre: ${formData.name}\nCorreo: ${formData.email}\nServicio: ${formData.service}\n\n${formData.message}`;

  // Sin backend: abre el cliente de correo con el mensaje ya precargado.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Consulta desde la web · ${formData.service}`);
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`Para: ${personalInfo.email}\n\n${buildMessage()}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contacto" className="py-20 md:py-28 relative bg-slate-100/60 dark:bg-[#070b14]/70 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" /><span>Contacto directo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Convirtamos tu necesidad en una solución</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base sm:text-lg">Cuéntanos el reto técnico o el servicio que necesitas. Respuesta ágil por WhatsApp o correo.</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-5 space-y-6" y={20}>
            <div className="p-7 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Canales de atención</h3>
              <motion.a whileHover={{ y: -2 }} href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/90 dark:border-emerald-800/50 hover:border-emerald-400 transition group">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-500 text-white"><MessageCircle className="w-5 h-5" /></div>
                  <div>
                    <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">WhatsApp inmediato</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{personalInfo.whatsappDisplay}</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a whileHover={{ y: -2 }} href={`mailto:${personalInfo.email}`} className="flex items-center justify-between p-4 rounded-2xl bg-electric-50/60 dark:bg-electric-950/30 border border-electric-200/80 dark:border-electric-800/40 hover:border-electric-400 transition group">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-electric-500 text-white"><Mail className="w-5 h-5" /></div>
                  <div>
                    <div className="text-[11px] font-semibold text-electric-700 dark:text-electric-400">Correo electrónico</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{personalInfo.email}</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-electric-600 dark:text-electric-400 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                <div className="p-2.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"><MapPin className="w-5 h-5" /></div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-400 uppercase">Cobertura</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200">{personalInfo.location}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Atención local y proyectos remotos</div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Perfiles</span>
              <div className="flex items-center space-x-2.5">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-electric-600 text-xs font-mono font-medium transition"><Github className="w-3.5 h-3.5" /><span>GitHub</span></a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-electric-50 dark:bg-electric-950/60 text-electric-700 dark:text-electric-300 hover:bg-electric-100 text-xs font-mono font-medium transition"><Linkedin className="w-3.5 h-3.5" /><span>LinkedIn</span></a>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Atajos rápidos</span>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((p, idx) => (
                  <motion.button key={idx} type="button" whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} onClick={() => setFormData({ ...formData, message: p.msg })} className="text-xs px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-electric-50 hover:text-electric-700 dark:hover:bg-electric-950/50 dark:hover:text-electric-300 transition">+ {p.label}</motion.button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.05} y={20}>
            <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-200/30 dark:shadow-none">
              {isSubmitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto"><CheckCircle2 className="w-8 h-8" /></div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Tu mensaje está listo</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">Abrimos tu cliente de correo con el mensaje precargado. Si no se abrió, copialo y pegalo en tu mail, o mandalo por WhatsApp.</p>
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} onClick={dispatchToWhatsApp} className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20"><MessageCircle className="w-4 h-4" /><span>Abrir WhatsApp</span></motion.button>
                    <button onClick={copyMessage} className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-semibold text-electric-700 dark:text-electric-300 bg-electric-50 dark:bg-electric-950/50 hover:bg-electric-100 dark:hover:bg-electric-900/50 transition">{copied ? 'Copiado ✓' : 'Copiar mensaje'}</button>
                    <button onClick={() => { setIsSubmitted(false); setCopied(false); }} className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">Editar</button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-4 mb-2">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Solicitar asesoría</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Completa el formulario o usa WhatsApp directo para una respuesta más rápida.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contacto-nombre" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5">Nombre / Empresa *</label>
                      <input id="contacto-nombre" name="name" autoComplete="name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Tu nombre" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-electric-500/30 focus:border-electric-500 transition" />
                    </div>
                    <div>
                      <label htmlFor="contacto-correo" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5">Correo *</label>
                      <input id="contacto-correo" name="email" autoComplete="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="correo@empresa.com" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-electric-500/30 focus:border-electric-500 transition" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contacto-servicio" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5">Servicio de interés</label>
                    <select id="contacto-servicio" name="service" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-electric-500/30 focus:border-electric-500 transition cursor-pointer">
                      {services.map((srv) => <option key={srv.id} value={srv.title}>{srv.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contacto-requerimiento" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5">Requerimiento *</label>
                    <textarea id="contacto-requerimiento" name="message" required rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Describe la solución que necesitas, tiempos o dudas técnicas..." className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-electric-500/30 focus:border-electric-500 transition resize-none" />
                  </div>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <motion.button type="submit" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="flex-1 inline-flex items-center justify-center space-x-2 py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-electric-500 to-electric-700 hover:from-electric-600 hover:to-electric-800 text-white shadow-md shadow-electric-500/20 transition-all"><Send className="w-4 h-4" /><span>Enviar por correo</span></motion.button>
                    <motion.button type="button" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} onClick={dispatchToWhatsApp} className="inline-flex items-center justify-center space-x-2 py-3.5 px-6 rounded-xl font-bold text-sm bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20 transition-all"><MessageCircle className="w-4 h-4" /><span>WhatsApp directo</span></motion.button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}