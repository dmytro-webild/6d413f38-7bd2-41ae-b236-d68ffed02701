import { Outlet } from "react-router-dom";
import NavbarHudCorners from "@/components/navbars/NavbarHudCorners";
import FooterHorizonMark from "@/components/sections/footer/FooterHorizonMark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudCorners
          brand="Максим Глазырин"
          navItems={[
            {
              name: "Обо мне",
              href: "#about"
            },
            {
              name: "AI-инструменты",
              href: "#gallery"
            },
            {
              name: "Опыт Сбер",
              href: "#faq"
            },
            {
              name: "Финтех",
              href: "#pricing"
            },
            {
              name: "Инженерия",
              href: "#team"
            },
            {
              name: "Контакты",
              href: "#cta"
            }
          ]}
          primaryButton={{
            text: "Связаться",
            href: "#cta"
          }}
          contactLink={{
            text: "maxim@glazyrin.ai",
            href: "mailto:maxim@glazyrin.ai"
          }}
          introDelay={1.6}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-10" data-terrain="calm">
        <FooterHorizonMark
          brand="Maxim Glazyrin"
          coordinates="N 55.75 / E 37.61"
          location="Москва, Россия"
          copyright="© 2026 Максим Глазырин. Все права защищены."
          backToTop={{
            text: "Наверх",
            href: "#hero"
          }}
          legal={[
            {
              text: "Конфиденциальность",
              href: "#"
            },
            {
              text: "Условия использования",
              href: "#"
            }
          ]}
          columns={[
            {
              title: "Навигация",
              items: [
                {
                  text: "Главная",
                  href: "#hero"
                },
                {
                  text: "О себе",
                  href: "#about"
                },
                {
                  text: "AI-технологии",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Опыт",
              items: [
                {
                  text: "Сбер",
                  href: "#faq"
                },
                {
                  text: "Альфа-Банк",
                  href: "#pricing"
                },
                {
                  text: "Инженерная база",
                  href: "#team"
                }
              ]
            },
            {
              title: "Контакты",
              items: [
                {
                  text: "Telegram",
                  href: "https://t.me/mglazyrin"
                },
                {
                  text: "LinkedIn",
                  href: "https://linkedin.com/in/mglazyrin"
                },
                {
                  text: "Резюме PDF",
                  href: "https://mglazyrin.ru/cv.pdf"
                }
              ]
            }
          ]}
          positionText="System Analyst (GenAI / LLM)"
        />
      </footer>
    </div>
  );
}
