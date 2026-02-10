import { useEffect, useState } from 'react';
import CountUp from './reactbits/CountUp';
import ScrollReveal from './reactbits/ScrollReveal';
import GradientText from './reactbits/GradientText';

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  bio: string | null;
  name: string | null;
}

interface GitHubEvent {
  type: string;
  created_at: string;
}

function ContributionGraph({ events }: { events: GitHubEvent[] }) {
  // Build a 52-week contribution grid from events
  const weeks = 20;
  const days = 7;
  const today = new Date();
  const grid: number[][] = [];

  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < days; d++) {
      const date = new Date(today);
      date.setDate(date.getDate() - ((weeks - 1 - w) * 7 + (6 - d)));
      const dateStr = date.toISOString().split('T')[0];
      const count = events.filter(
        (e) => e.created_at.startsWith(dateStr)
      ).length;
      week.push(count);
    }
    grid.push(week);
  }

  const getColor = (count: number) => {
    if (count === 0) return 'rgba(255, 255, 255, 0.05)';
    if (count === 1) return 'rgba(59, 130, 246, 0.3)';
    if (count <= 3) return 'rgba(59, 130, 246, 0.5)';
    if (count <= 5) return 'rgba(139, 92, 246, 0.6)';
    return 'rgba(139, 92, 246, 0.8)';
  };

  return (
    <div className="flex gap-[3px] justify-center overflow-x-auto py-2">
      {grid.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-[3px]">
          {week.map((count, di) => (
            <div
              key={di}
              className="w-3 h-3 rounded-sm transition-all duration-200 hover:scale-125"
              style={{ backgroundColor: getColor(count) }}
              title={`${count} contributions`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function GitHubStats() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, eventsRes] = await Promise.all([
          fetch('https://api.github.com/users/richard-melo'),
          fetch('https://api.github.com/users/richard-melo/events/public?per_page=100'),
        ]);
        const userData = await userRes.json();
        const eventsData = await eventsRes.json();
        setUser(userData);
        setEvents(Array.isArray(eventsData) ? eventsData : []);
      } catch (err) {
        console.error('GitHub API error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const pushEvents = events.filter((e) => e.type === 'PushEvent').length;

  return (
    <section id="github" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <GradientText>GitHub</GradientText>
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg">
              Acompanhe minhas contribuições e projetos open source.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="glass rounded-2xl p-8 max-w-4xl mx-auto">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
              </div>
            ) : user ? (
              <>
                {/* Profile header */}
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/10">
                  <img
                    src={user.avatar_url}
                    alt="GitHub Avatar"
                    className="w-16 h-16 rounded-full ring-2 ring-purple-500/30"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{user.name || 'richard-melo'}</h3>
                    {user.bio && <p className="text-white/50 text-sm">{user.bio}</p>}
                  </div>
                  <a
                    href="https://github.com/richard-melo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto glass glass-hover px-4 py-2 rounded-xl text-sm text-white/60 hover:text-white transition-all"
                  >
                    Ver Perfil
                  </a>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-400">
                      <CountUp to={user.public_repos} />
                    </div>
                    <div className="text-sm text-white/40 mt-1">Repositórios</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400">
                      <CountUp to={user.followers} />
                    </div>
                    <div className="text-sm text-white/40 mt-1">Seguidores</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">
                      <CountUp to={pushEvents} />
                    </div>
                    <div className="text-sm text-white/40 mt-1">Contribuições Recentes</div>
                  </div>
                </div>

                {/* Contribution graph */}
                <div>
                  <h4 className="text-sm text-white/40 mb-4">Atividade Recente</h4>
                  <ContributionGraph events={events} />
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-white/40">
                Não foi possível carregar dados do GitHub
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
