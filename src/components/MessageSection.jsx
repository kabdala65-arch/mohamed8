import { motion } from 'framer-motion'
import './MessageSection.css'

export default function MessageSection() {
  return (
    <section className="message-section">
      <motion.div
        className="message-wrapper"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="ring-glow-wrapper">
          <div className="ring-glow">
            <span className="ring-heart">♥</span>
          </div>
        </div>

        <h2 className="message-title">
          <span className="message-lead">يا أغلى إنسان في حياتي...</span>
          <span className="signature">محمد ❤️</span>
        </h2>

        <motion.p
          className="message-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          محمد حبيبي، بحبك أوي ومش قادرة أوصفلك حجم اللي في قلبي.<br /><br />
          عاوزة تفضل جنبي، لأنك بتوحشني كل دقيقة، وعاوزة أوصلك إني معاك<br />
          وهفضل في ظهرك طول ما أنا عايشة، انت أملي الوحيد وسندي.<br /><br />
          ورغم كل مشاكلنا، استحملتني وفضلت جنبي، وأنا عاوزة أوصلك إني بحبك أوي.<br /><br />
          مهما حصل بينا، حسيت إن الجيش واخد منك حتة غالية أوي على قلبي،<br />
          وبدعي ربنا يرجعك لي بالسلامة.<br /><br />
          ولو الزمن يرجع تاني مليون مرة، هختارك تاني من غير ما أفكر.<br /><br />
          وعد مني: هفضل جنبك، هحترمك وأقدّرك، وهكون معاك في كل الظروف
          حلوة كانت ولا صعبة، وربنا يديمك في حياتي.</motion.p>

        <motion.div
          className="message-signature-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />

        <motion.p
          className="message-from"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        >
          بحبك يا محمد بجد، وربنا يخليك ليا ويرجعك بالسلامة ❤️🌹
        </motion.p>
      </motion.div>
    </section>
  )
}
