import HeroSplitHorizon from "@/components/sections/hero/HeroSplitHorizon";
import AboutSurveyNote from "@/components/sections/about/AboutSurveyNote";
import GallerySurveyStack from "@/components/sections/gallery/GallerySurveyStack";
import FaqLogIndex from "@/components/sections/faq/FaqLogIndex";
import PricingSpecSheet from "@/components/sections/pricing/PricingSpecSheet";
import TeamTiltSpecimens from "@/components/sections/team/TeamTiltSpecimens";
import CtaHorizonSplit from "@/components/sections/statement/CtaHorizonSplit";
import TerrainDotStage from "@/components/kit/TerrainDotStage";
import LoaderCrosshairLock from "@/components/loaders/LoaderCrosshairLock";

export default function HomePage() {
  return (
    <>
      <TerrainDotStage

      />

      <LoaderCrosshairLock
        brand="Maxim Glazyrin"
        coordinates="N 55.75 / E 37.61"
      />

      <div id="hero" data-webild-section="HeroSplitHorizon" data-webild-section-id="HeroSplitHorizon-1" data-section="hero" className="relative z-10" data-terrain="rise" data-scene>
        <HeroSplitHorizon
          titleTop="Максим"
          titleBottom="Глазырин"
          description="Проектирую аналитические контуры, внедряю GenAI/LLM и SDD. 10+ лет в IT, 4+ года в системном анализе."
          readout={{
            value: "10+ лет",
            label: "в IT и 4+ года в аналитике GenAI"
          }}
          beacon={{
            label: "Москва, Россия",
            coordinates: "55.75 N / 37.61 E",
            elevation: 156
          }}
          primaryButton={{
            text: "Изучить опыт",
            href: "#about"
          }}
          secondaryButton={{
            text: "Связаться",
            href: "#cta"
          }}
          scrollLabel="Листайте вниз"
          introDelay={1.6}
        />
      </div>

      <div id="about" data-webild-section="AboutSurveyNote" data-webild-section-id="AboutSurveyNote-1" data-section="about" className="relative z-10" data-terrain="valley">
        <AboutSurveyNote
          label="Профиль"
          title="От требований до внедрения мультиагентных систем"
          description="Закрываю полный цикл системного анализа. Проектирую отказоустойчивые интеграции, моделирую процессы и настраиваю взаимодействия агентных сетей с человеком."
          imageSrc="https://img.b2bpic.net/free-photo/cheerful-admin-holding-laptop-chatting-with-colleagues-while-working_482257-124849.jpg"
          imageAlt="Cheerful admin holding laptop chatting with colleagues while working"
          meta="SYS.ANALYTICS // AI.LLM // 2026"
          items={[
            {
              value: "10+",
              label: "Лет в IT"
            },
            {
              value: "4+",
              label: "Года в аналитике"
            },
            {
              value: "100%",
              label: "Микросервисы"
            },
            {
              value: "HITL",
              label: "Контур HITL"
            },
            {
              value: "SDD",
              label: "Разработка по ТЗ"
            }
          ]}
          primaryButton={{
            text: "Инструменты AI",
            href: "#gallery"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySurveyStack" data-webild-section-id="GallerySurveyStack-1" data-section="gallery" className="relative z-10" data-terrain="valley" data-scene>
        <GallerySurveyStack
          label="Стек и инструменты"
          title="Инструменты и технологии AI"
          linkButton={{
            text: "Обсудить проект",
            href: "#cta"
          }}
          items={[
            {
              title: "Архитектура знаний и RAG",
              category: "LLM Архитектура",
              meta: "Vector DB / RAG",
              imageSrc: "https://img.b2bpic.net/free-photo/data-center-manager-runs-code_482257-90888.jpg",
              imageAlt: "Data center manager runs code"
            },
            {
              title: "Связывание контекстов MCP",
              category: "Интеграция",
              meta: "Model Context",
              imageSrc: "https://img.b2bpic.net/free-photo/polygonal-abstract-wireframeshapes-network-connection-big-data-concept-background-with-line-dot_90220-496.jpg",
              imageAlt: "Polygonal abstract wireframeshapes network connection big data concept background with line and dot"
            },
            {
              title: "Автоматизация и Tool-Use",
              category: "Tool-Use",
              meta: "API Workflows",
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-night_1101-414.jpg",
              imageAlt: "Laptop at night"
            },
            {
              title: "Динамическая маршрутизация",
              category: "Маршрутизация",
              meta: "Multi-LLM Router",
              imageSrc: "https://img.b2bpic.net/free-photo/golden-light-streak-background_1017-3395.jpg",
              imageAlt: "Golden light streak background"
            },
            {
              title: "Безопасность и фильтрация",
              category: "Безопасность",
              meta: "Prompt Guardrails",
              imageSrc: "https://img.b2bpic.net/free-vector/protect-digital-future-cyber-security-banner-with-glowing-shield-lock-symbol_120329-7692.jpg",
              imageAlt: "Protect Digital Future Cyber Security Banner with Glowing Shield and Lock Symbol"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqLogIndex" data-webild-section-id="FaqLogIndex-1" data-section="faq" className="relative z-10" data-terrain="valley">
        <FaqLogIndex
          label="Масштаб Сбера"
          title="Сбер: показатели и эффективный масштаб"
          button={{
            text: "Связаться",
            href: "#cta"
          }}
          items={[
            {
              title: "Как удалось добиться сокращения времени отчетов?",
              description: "Ускорение формирования отчетности на 90% было достигнуто путем оптимизации архитектуры данных и автоматизации процессов регулярных выгрузок."
            },
            {
              title: "Каков объем подготовленной технической документации?",
              description: "Успешно составлено и передано в разработку 148 ТЗ с детальным описанием REST API, Kafka-событий и структуры микросервисов."
            },
            {
              title: "За счет чего опережен стратегический график развития?",
              description: "Реализован трехлетний план развития всего за 2 года благодаря выстроенной методологии системного анализа и приоритезации бэклога."
            },
            {
              title: "Как изменились метрики качества и скорости онбординга?",
              description: "Рост показателей качества процессов составил с 32% до 95%, а время полноценного онбординга новых аналитиков сократилось до 2–3 недель."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingSpecSheet" data-webild-section-id="PricingSpecSheet-1" data-section="pricing" className="relative z-10" data-terrain="valley">
        <PricingSpecSheet
          label="Альфа-Банк"
          title="Финтех и работа со сложными данными"
          items={[
            {
              title: "Анализ данных",
              price: "SQL",
              period: "сложные выборки",
              description: "Сложные выборки и проверка структурированных массивов.",
              features: [
                {
                  label: "Качество",
                  value: "Data Quality"
                },
                {
                  label: "Сценарии",
                  value: "Test Cases"
                },
                {
                  label: "Проверка",
                  value: "Трассировка"
                }
              ],
              button: {
                text: "Детали опыта",
                href: "#cta"
              }
            },
            {
              title: "Надежность",
              price: "High",
              period: "высокая точность",
              description: "Гарантия точности спецификаций и трассировки требований.",
              features: [
                {
                  label: "Качество",
                  value: "Traceability"
                },
                {
                  label: "Сценарии",
                  value: "Reliability"
                },
                {
                  label: "Проверка",
                  value: "Efficiency"
                }
              ],
              button: {
                text: "Связаться",
                href: "#cta"
              }
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamTiltSpecimens" data-webild-section-id="TeamTiltSpecimens-1" data-section="team" className="relative z-10" data-terrain="valley">
        <TeamTiltSpecimens
          label="Бэкграунд"
          title="Инженерный фундамент и экспертиза"
          button={{
            text: "Связаться",
            href: "#cta"
          }}
          items={[
            {
              name: "Мария Попова",
              role: "Инженер-конструктор",
              meta: "ЕВРАЗ",
              imageSrc: "https://img.b2bpic.net/free-photo/female-electrician-hard-hat-near-control-panel-technician-portrait_169016-70993.jpg"
            },
            {
              name: "Никита Морозов",
              role: "Системный аналитик",
              meta: "Стальпромтехника",
              imageSrc: "https://img.b2bpic.net/free-photo/middle-eastern-businessman-does-daily-tasks-corporate-job_482257-116713.jpg"
            },
            {
              name: "Полина Лебедева",
              role: "Эксперт WorldSkills",
              meta: "Москва",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-woman-business-using-laptop-work-beauty-black-african-american-isolated-gray-background_640221-20.jpg"
            },
            {
              name: "Дмитрий Смирнов",
              role: "Ведущий архитектор",
              meta: "ХЗ Планта",
              imageSrc: "https://img.b2bpic.net/free-photo/html-css-collage-concept-with-person_23-2150061986.jpg"
            },
            {
              name: "Екатерина Новикова",
              role: "Аналитик процессов",
              meta: "Москва",
              imageSrc: "https://img.b2bpic.net/free-photo/project-manager-sitting-office-desk_482257-127147.jpg"
            },
            {
              name: "Павел Соколов",
              role: "Разработчик САПР",
              meta: "Екатеринбург",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-senior-businessman-using-digital-tablet_1262-2358.jpg"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaHorizonSplit" data-webild-section-id="CtaHorizonSplit-1" data-section="cta" className="relative z-10" data-terrain="calm">
        <CtaHorizonSplit
          label="Связаться"
          title="Обсудим ваш AI-проект"
          primaryButton={{
            text: "Написать в Telegram",
            href: "https://t.me/mglazyrin"
          }}
          secondaryButton={{
            text: "Скачать резюме",
            href: "https://mglazyrin.ru/cv.pdf"
          }}
        />
      </div>
    </>
  );
}
