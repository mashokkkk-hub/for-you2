import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Clock, GraduationCap, MessageSquare, Volume2, Zap, Target, TrendingUp } from "lucide-react";

const features = [
  { icon: BookOpen, title: "Словарный запас", desc: "Слова от A1 до C2 с примерами", path: "/vocabulary", color: "text-primary bg-primary/10" },
  { icon: Clock, title: "Времена", desc: "Все 12 времён с формулами", path: "/tenses", color: "text-secondary bg-secondary/10" },
  { icon: GraduationCap, title: "Грамматика", desc: "Правила и упражнения", path: "/grammar", color: "text-accent bg-accent/10" },
  { icon: MessageSquare, title: "Практика", desc: "Тесты и викторины", path: "/practice", color: "text-info bg-info/10" },
  { icon: Volume2, title: "Произношение", desc: "Тренировка звуков", path: "/pronunciation", color: "text-primary bg-primary/10" },
];

const stats = [
  { icon: Target, value: "6", label: "Уровней" },
  { icon: Zap, value: "12", label: "Времён" },
  { icon: TrendingUp, value: "40+", label: "Слов" },
];

const Index = () => {
  return (
    <div className="min-h-screen pb-20 md:pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Учи английский эффективно
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
              Твой путь к <span className="text-primary">свободному</span> английскому
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Слова, грамматика, времена и произношение — всё в одном приложении. От начального до продвинутого уровня.
            </p>
            <div className="flex justify-center gap-3">
              <Link
                to="/vocabulary"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-display font-semibold hover:opacity-90 transition-opacity"
              >
                Начать учить <BookOpen className="w-4 h-4" />
              </Link>
              <Link
                to="/practice"
                className="inline-flex items-center gap-2 bg-muted text-foreground px-6 py-3 rounded-xl font-display font-semibold hover:bg-muted/80 transition-colors"
              >
                Пройти тест
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center gap-8 md:gap-16 mt-12"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <s.icon className="w-5 h-5 text-primary mx-auto mb-1" />
                <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="font-display text-2xl font-bold text-center mb-8">Разделы</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <Link to={f.path} className="glass-card p-6 block hover:shadow-md transition-shadow group">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
