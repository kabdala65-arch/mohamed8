import { motion } from 'framer-motion'
import './PromiseSection.css'

export default function PromiseSection() {
  return (
    <section className="promise-section">
      <motion.div
        className="promise-block"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <span className="section-tag">وعد</span>
        <p className="promise-text">
          هوعدك إني هفضل زي ما انت عارفني، اللي بتحبك وملهاش غيرك،
          وهفضل في ظهرك طول ما أنا عايشة، سندك والكتف اللي ترتاح عليها ♥
        </p>
      </motion.div>

      <motion.div
        className="poem-block"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        <span className="section-tag">طول العمر</span>
        <p className="poem-text">
          هفضل أحبك بنفس الشكل ده، مش أكتر ومش أقل<br />
          وهفضل حاسة إنك بيتي، وإنك الأمان اللي بدوّر عليه ♥<br /><br />
          مهما الأيام اتغيّرت وحياتنا اختلفت<br />
          هفضل شايفاك زي أول يوم بالظبط<br />
          وحتى لو كبرنا وكل حاجة حوالينا اتغيّرت<br />
          هيفضل حبي ليك زي ما هو، من غير نهاية<br /><br />
          أنت أملي الوحيد وسندي، ورغم كل مشاكلنا استحملتني<br />
          وحسيت إن الجيش واخد منك حتة غالية أوي على قلبي<br />
          بس بدعي ربنا كل يوم يرجعك لي بالسلامة ♥<br /><br />
          هفضل بحبك بطريقتي، وبشكلي اللي انت متعوّد عليه<br />
          وهفضل حاسة إني محظوظة إني لقيتك ♥♥♥
        </p>
      </motion.div>
    </section>
  )
}
