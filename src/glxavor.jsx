
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Biznes from "./pages/biznes";
function Home() {
  useEffect(() => {
    window.openToast = function (msg) {
      const toast = document.getElementById("toast");
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.remove("opacity-0");
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => toast.classList.add("opacity-0"), 2600);
    };

        function openToast(msg) {
            const toast = document.getElementById('toast');
            toast.textContent = msg;
            toast.classList.remove('opacity-0');
            clearTimeout(window._toastTimer);
            window._toastTimer = setTimeout(() => toast.classList.add('opacity-0'), 2600);
        }

        document.getElementById('mobileMenuBtn').addEventListener('click', () => {
            document.getElementById('mobileMenu').classList.toggle('hidden');
        });

        const heroData = [
            {
                title: 'Օնլայն ավանդ EvocaTOUCH հավելվածով',
                subtitle: 'Դիր ավանդ Evocabank-ում բարձր, շատ բարձր տոկոսներով',
                badge: 'Մինչև 10.5%'
            },
            {
                title: 'Ակնթարթային օնլայն վարկ մինչև 15 մլն ֏',
                subtitle: 'Դիմիր EvocaTOUCH-ով և ստացիր գումարը քարտիդ րոպեների ընթացքում',
                badge: 'Սկսած 11%'
            },
            {
                title: 'Evoca Travel Card՝ քո ճամփորդությունների համար',
                subtitle: 'Քեշբեք, VIP սրահներ և անվճար կանխիկացում ամբողջ աշխարհում',
                badge: 'Մինչև 5% քեշբեք'
            }
        ];
        let heroIdx = 0;

        function renderHero(index) {
            heroIdx = (index + heroData.length) % heroData.length;
            const slide = heroData[heroIdx];
            document.getElementById('heroTitle').textContent = slide.title;
            document.getElementById('heroSubtitle').textContent = slide.subtitle;
            document.getElementById('heroBadgeVal').textContent = slide.badge;
            document.querySelectorAll('.hero-dot').forEach((dot, i) => {
                if (i === heroIdx) {
                    dot.classList.add('w-7', 'bg-evoca');
                    dot.classList.remove('w-2', 'bg-purple-300');
                } else {
                    dot.classList.remove('w-7', 'bg-evoca');
                    dot.classList.add('w-2', 'bg-purple-300');
                }
            });
        }
        document.getElementById('heroPrev').addEventListener('click', () => renderHero(heroIdx - 1));
        document.getElementById('heroNext').addEventListener('click', () => renderHero(heroIdx + 1));
        document.querySelectorAll('.hero-dot').forEach(dot => {
            dot.addEventListener('click', () => renderHero(Number(dot.dataset.index)));
        });

        const cardsData = [
            {
                name: 'Arca Classic',
                desc: 'Ձեռք բեր Arca Classic քարտ և կատարիր անկանխիկ գործարքներ՝ օգտվելով բոլոր հիմնական բանկային ծառայություններից Հայաստանում և արտերկրում։',
                gradient: 'linear-gradient(135deg, #211D2B 0%, #3E3354 100%)',
                number: '5300 2345 6000 7890',
                brand: 'ArCa'
            },
            {
                name: 'Evoca Travel Card',
                desc: 'Քարտ՝ ստեղծված ճամփորդությունների սիրահարների համար։ Վայելիր մինչև 5% քեշբեք և արտոնություններ օդանավակայաններում։',
                gradient: 'linear-gradient(135deg, #6D00E6 0%, #B14EFF 100%)',
                number: '5412 8890 1122 3344',
                brand: 'Mastercard'
            },
            {
                name: 'Wilco Visa Infinite',
                desc: 'Պրեմիում կարգավիճակի քարտ՝ բացառիկ կոնսիերժ ծառայությամբ, ապահովագրությամբ և VIP սրահների անսահմանափակ մուտքով։',
                gradient: 'linear-gradient(135deg, #2B2A2E 0%, #6E6A75 100%)',
                number: '4111 2222 3333 9999',
                brand: 'VISA Infinite'
            },
            {
                name: 'Visa Business',
                desc: 'Կառավարիր քո ընկերության ծախսերը հեշտ և արդյունավետ՝ օգտվելով կորպորատիվ արտոնություններից։',
                gradient: 'linear-gradient(135deg, #0F172A 0%, #334155 100%)',
                number: '4532 7766 5544 1100',
                brand: 'VISA Business'
            },
            {
                name: 'Winter Park Gift Card',
                desc: 'Հիանալի նվեր ձմեռային հանգստի և ակտիվ ժամանցի սիրահարների համար։',
                gradient: 'linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)',
                number: '9000 1234 5678 0001',
                brand: 'Gift Card'
            },
            {
                name: 'Dalma Gift Card',
                desc: 'Նվիրիր շոփինգի ազատություն Dalma Garden Mall-ի բոլոր խանութներում։',
                gradient: 'linear-gradient(135deg, #10B981 0%, #6D00E6 100%)',
                number: '9000 9876 5432 0002',
                brand: 'DALMA'
            }
        ];
        let activeCardIdx = 0;

        function renderCards() {
            const thumbsContainer = document.getElementById('cardThumbs');
            thumbsContainer.innerHTML = '';
            cardsData.forEach((c, i) => {
                const btn = document.createElement('button');
                btn.className = `shrink-0 w-24 h-14 rounded-xl transition border-2 ${i === activeCardIdx ? 'border-evoca scale-105 shadow-md' : 'border-transparent opacity-65 hover:opacity-100'}`;
                btn.style.background = c.gradient;
                btn.title = c.name;
                btn.innerHTML = `<span class="text-[8px] font-bold text-white/90 block text-left px-2">${c.brand}</span>`;
                btn.onclick = () => { activeCardIdx = i; renderCards(); };
                thumbsContainer.appendChild(btn);
            });

            const active = cardsData[activeCardIdx];
            document.getElementById('showcaseCard').style.background = active.gradient;
            document.getElementById('showcaseCardTitle').textContent = active.name;
            document.getElementById('showcaseCardDesc').textContent = active.desc;
            document.getElementById('showcaseCardNumber').textContent = active.number;
            document.getElementById('showcaseCardBrand').textContent = active.brand;
        }
        document.getElementById('cardUpBtn').addEventListener('click', () => {
            activeCardIdx = (activeCardIdx - 1 + cardsData.length) % cardsData.length;
            renderCards();
        });
        document.getElementById('cardDownBtn').addEventListener('click', () => {
            activeCardIdx = (activeCardIdx + 1) % cardsData.length;
            renderCards();
        });
        renderCards();

        const cardEl = document.getElementById('showcaseCard');
        cardEl.addEventListener('mousemove', (e) => {
            const rect = cardEl.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            cardEl.style.transform = `rotateY(${x / 18}deg) rotateX(${-y / 18}deg)`;
        });
        cardEl.addEventListener('mouseleave', () => {
            cardEl.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });

        let calcMode = 'loan';
        const amountSlider = document.getElementById('calcAmountSlider');
        const termSlider = document.getElementById('calcTermSlider');
        const rateSlider = document.getElementById('calcRateSlider');

        function formatNum(n) {
            return Math.round(n).toLocaleString('ru-RU') + ' ֏';
        }

        function updateCalculator() {
            const P = Number(amountSlider.value);
            const n = Number(termSlider.value);
            const annualRate = Number(rateSlider.value);
            document.getElementById('calcAmountVal').textContent = formatNum(P);
            document.getElementById('calcTermVal').textContent = `${n} ամիս`;
            document.getElementById('calcRateVal').textContent = `${annualRate}%`;

            if (calcMode === 'loan') {
                const r = (annualRate / 100) / 12;
                const monthly = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
                const total = monthly * n;
                const interest = total - P;
                document.getElementById('resLabel1').textContent = 'Ամսական վճար';
                document.getElementById('resLabel2').textContent = 'Ընդամենը մարում';
                document.getElementById('resLabel3').textContent = 'Ընդամենը տոկոս';
                document.getElementById('resMonthly').textContent = formatNum(monthly);
                document.getElementById('resTotal').textContent = formatNum(total);
                document.getElementById('resInterest').textContent = formatNum(interest);
            } else {
                const interest = P * (annualRate / 100) * (n / 12);
                const total = P + interest;
                document.getElementById('resLabel1').textContent = 'Ամսական եկամուտ';
                document.getElementById('resLabel2').textContent = 'Ընդամենը գումար';
                document.getElementById('resLabel3').textContent = 'Կուտակված տոկոս';
                document.getElementById('resMonthly').textContent = formatNum(interest / n);
                document.getElementById('resTotal').textContent = formatNum(total);
                document.getElementById('resInterest').textContent = formatNum(interest);
            }
        }

        [amountSlider, termSlider, rateSlider].forEach(el => el.addEventListener('input', updateCalculator));
        document.getElementById('calcBtn').addEventListener('click', () => {
            updateCalculator();
            openToast('Հաշվարկը թարմացվեց');
        });
        document.getElementById('tabLoan').addEventListener('click', function() {
            calcMode = 'loan';
            this.classList.add('text-evoca', 'border-evoca', 'font-bold');
            this.classList.remove('text-evoca-muted', 'border-transparent');
            document.getElementById('tabDeposit').classList.remove('text-evoca', 'border-evoca', 'font-bold');
            document.getElementById('tabDeposit').classList.add('text-evoca-muted', 'border-transparent');
            document.getElementById('calcAmountLabel').textContent = 'Վարկի գումար';
            updateCalculator();
        });
        document.getElementById('tabDeposit').addEventListener('click', function() {
            calcMode = 'deposit';
            this.classList.add('text-evoca', 'border-evoca', 'font-bold');
            this.classList.remove('text-evoca-muted', 'border-transparent');
            document.getElementById('tabLoan').classList.remove('text-evoca', 'border-evoca', 'font-bold');
            document.getElementById('tabLoan').classList.add('text-evoca-muted', 'border-transparent');
            document.getElementById('calcAmountLabel').textContent = 'Ավանդի գումար';
            updateCalculator();
        });
        updateCalculator();

        const ratesInAMD = {
            AMD: 1,
            USD: 357.5,
            EUR: 382.5,
            RUB: 4.19
        };
        function convertCurrency() {
            const amount = Number(document.getElementById('convFromAmount').value) || 0;
            const from = document.getElementById('convFromCurr').value;
            const to = document.getElementById('convToCurr').value;
            const result = (amount * ratesInAMD[from]) / ratesInAMD[to];
            document.getElementById('convToAmount').value = result.toFixed(2);
        }
        ['convFromAmount', 'convFromCurr', 'convToCurr'].forEach(id => {
            document.getElementById(id).addEventListener('input', convertCurrency);
            document.getElementById(id).addEventListener('change', convertCurrency);
        });
        convertCurrency();

        document.querySelectorAll('.rate-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.rate-tab').forEach(t => {
                    t.classList.remove('font-bold', 'text-evoca', 'border-b-2', 'border-evoca');
                    t.classList.add('font-medium', 'text-evoca-muted');
                });
                tab.classList.add('font-bold', 'text-evoca', 'border-b-2', 'border-evoca');
                tab.classList.remove('font-medium', 'text-evoca-muted');
            });
        });

        const chatPopup = document.getElementById('chatPopup');
        document.getElementById('chatToggleBtn').addEventListener('click', () => chatPopup.classList.toggle('hidden'));
        document.getElementById('closeChatBtn').addEventListener('click', () => chatPopup.classList.add('hidden'));
        document.getElementById('chatForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('chatInput');
            const text = input.value.trim();
            if (!text) return;
            const msgBox = document.getElementById('chatMessages');
            msgBox.innerHTML += `<div class="bg-evoca text-white p-3 rounded-2xl rounded-tr-sm ml-auto max-w-[85%] shadow-sm">${text}</div>`;
            input.value = '';
            msgBox.scrollTop = msgBox.scrollHeight;
            setTimeout(() => {
                msgBox.innerHTML += `<div class="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm text-evoca-charcoal max-w-[85%]">Շնորհակալություն Ձեր հաղորդագրության համար։ Մեր մասնագետը շուտով կպատասխանի։</div>`;
                msgBox.scrollTop = msgBox.scrollHeight;
            }, 600);
        });

    return () => clearTimeout(window._toastTimer);
  }, []);

  return (
    <>


    <div className="bg-[#F9F8FC] border-b border-gray-100 text-xs text-evoca-muted hidden lg:block">
        <div className="max-w-[1320px] mx-auto px-6 h-10 flex items-center justify-between">
            <div className="flex items-center space-x-5">
                <a href="#" className="font-semibold text-evoca transition">Ֆիզիկական անձինք</a>
<Link to="/biznes" className="hover:text-evoca transition">
  Բիզնես
</Link>
                <a href="#" className="hover:text-evoca transition">Մեր մասին</a>
                <a href="#" className="hover:text-evoca transition">Նորություններ</a>
                <a href="#" className="hover:text-evoca transition">Միջ</a>
                <a href="#" className="hover:text-evoca transition">Կարիերա</a>
            </div>
            <div className="flex items-center space-x-4">
                <a href="#" className="hover:text-evoca transition font-medium">Մուտք անել</a>
                <span className="text-gray-300">|</span>
                <button className="flex items-center space-x-1 hover:text-evoca transition font-medium">
                    <span>Հայերեն</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div className="flex items-center space-x-3 pl-2">
                    <button aria-label="Search" className="hover:text-evoca transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                    </button>
                    <a href="#branches" aria-label="Branches" className="hover:text-evoca transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    </a>
                    <a href="tel:+37410605555" aria-label="Phone" className="hover:text-evoca transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                    </a>
                </div>
            </div>
        </div>
    </div>

    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.03)] border-b border-gray-100">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
            <a href="#" className="flex items-center space-x-2 shrink-0">
                <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 8L18 33H22L34 8H27L20 23.5L13 8H6Z" fill="#6D00E6"/>
                    <path d="M26 8L20 21L23 27L33 8H26Z" fill="#9D4DFF" opacity="0.7"/>
                </svg>
                <span className="text-2xl font-extrabold tracking-tight text-evoca">evoca</span>
            </a>

            <nav className="hidden xl:flex items-center space-x-6 text-[14px] font-medium text-evoca-charcoal">
                <a href="#calculator" className="hover:text-evoca transition">Վարկեր</a>
                <a href="#cards" className="hover:text-evoca transition">Քարտեր</a>
                <a href="#calculator" className="hover:text-evoca transition">Ավանդներ</a>
                <a href="#best" className="hover:text-evoca transition">Հաշիվներ</a>
                <a href="#rates" className="hover:text-evoca transition">Փոխանցումներ</a>
                <a href="#best" className="hover:text-evoca transition">Արժեթղթեր</a>
                <a href="#mobile-banking" className="hover:text-evoca transition font-semibold">EvocaSALARY</a>
                <a href="#mobile-banking" className="hover:text-evoca transition font-semibold">EvocaTOUCH</a>
            </nav>

            <div className="flex items-center space-x-3 shrink-0">
                <button onClick={() => window.openToast('Դուք անցնում եք EvocaONLINE համակարգ')} className="bg-evoca hover:bg-evoca-dark text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-md shadow-evoca/20 transition transform hover:-translate-y-0.5">
                    EvocaONLINE
                </button>
                <button id="mobileMenuBtn" className="p-2 rounded-xl hover:bg-evoca-lavender text-evoca-charcoal transition xl:hidden" aria-label="Menu">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                </button>
                <button className="hidden xl:flex p-2 rounded-xl hover:bg-evoca-lavender text-evoca-charcoal transition" aria-label="Menu">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                </button>
            </div>
        </div>

        <div id="mobileMenu" className="hidden xl:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3 shadow-lg">
            <a href="#calculator" className="block py-2 text-sm font-medium hover:text-evoca">Վարկեր</a>
            <a href="#cards" className="block py-2 text-sm font-medium hover:text-evoca">Քարտեր</a>
            <a href="#calculator" className="block py-2 text-sm font-medium hover:text-evoca">Ավանդներ</a>
            <a href="#best" className="block py-2 text-sm font-medium hover:text-evoca">Հաշիվներ</a>
            <a href="#rates" className="block py-2 text-sm font-medium hover:text-evoca">Փոխանցումներ</a>
            <a href="#mobile-banking" className="block py-2 text-sm font-semibold text-evoca">EvocaTOUCH</a>
        </div>
    </header>

    <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F3FF] via-[#FDFBFF] to-[#F3E8FF] pt-10 pb-16 lg:py-20">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-pink-200/25 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">
            <div id="heroSlides" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[380px]">
                <div className="lg:col-span-6 space-y-6 transition-all duration-500">
                    <h1 id="heroTitle" className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-evoca-charcoal leading-[1.2]">
                        Օնլայն ավանդ EvocaTOUCH հավելվածով
                    </h1>
                    <p id="heroSubtitle" className="text-base sm:text-lg text-evoca-muted leading-relaxed max-w-lg">
                        Դիր ավանդ Evocabank-ում բարձր, շատ բարձր տոկոսներով
                    </p>
                    <div className="pt-2">
                        <a id="heroBtn" href="#calculator" className="inline-block bg-evoca hover:bg-evoca-dark text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full shadow-lg shadow-evoca/25 transition transform hover:-translate-y-0.5">
                            Մանրամասնել պայմաններին
                        </a>
                    </div>
                </div>

                <div className="lg:col-span-6 flex justify-center lg:justify-end">
                    <div className="relative w-full max-w-[460px] h-[300px] sm:h-[340px]">
                        <div className="absolute top-2 right-6 z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-[#B666FF] to-[#6D00E6] shadow-2xl shadow-purple-500/40 flex items-center justify-center text-white text-5xl font-extrabold rotate-12 animate-float">
                            %
                        </div>
                        <div className="absolute bottom-8 left-4 z-20 w-16 h-16 rounded-full bg-gradient-to-tr from-[#E0B0FF] to-white shadow-xl border border-white/60 animate-float-delayed"></div>
                        <div className="relative w-full h-full flex items-end justify-center pb-4">
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-t from-[#9D4DFF] to-[#D1B3FF] shadow-lg transform -skew-y-6 mr-2"></div>
                            <div className="w-20 h-32 sm:w-24 sm:h-36 rounded-2xl bg-gradient-to-t from-[#7A1FFF] to-[#C299FF] shadow-xl transform -skew-y-6 mr-2"></div>
                            <div className="w-24 h-44 sm:w-28 sm:h-48 rounded-2xl bg-gradient-to-t from-[#6D00E6] to-[#B07CFF] shadow-2xl transform -skew-y-6 relative overflow-hidden">
                                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                                <div className="absolute bottom-4 left-3 right-3 h-2 bg-white/40 rounded-full"></div>
                                <div className="absolute bottom-8 left-3 right-8 h-2 bg-white/30 rounded-full"></div>
                            </div>
                        </div>
                        <div className="absolute bottom-2 right-2 z-30 bg-white/80 backdrop-blur-md border border-white rounded-2xl px-5 py-3 shadow-xl flex items-center space-x-3">
                            <div className="w-9 h-9 rounded-full bg-evoca-lavender text-evoca flex items-center justify-center font-bold">֏</div>
                            <div>
                                <div className="text-[11px] text-evoca-muted font-medium">Տարեկան եկամուտ</div>
                                <div id="heroBadgeVal" className="text-sm font-bold text-evoca">Մինչև 10.5%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-center space-x-6 mt-8">
                <button id="heroPrev" className="w-9 h-9 rounded-full border border-evoca/30 text-evoca hover:bg-evoca hover:text-white flex items-center justify-center transition" aria-label="Previous slide">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <div id="heroDots" className="flex items-center space-x-2.5">
                    <button className="hero-dot w-7 h-2 rounded-full bg-evoca transition-all" data-index="0"></button>
                    <button className="hero-dot w-2 h-2 rounded-full bg-purple-300 hover:bg-evoca transition-all" data-index="1"></button>
                    <button className="hero-dot w-2 h-2 rounded-full bg-purple-300 hover:bg-evoca transition-all" data-index="2"></button>
                </div>
                <button id="heroNext" className="w-9 h-9 rounded-full border border-evoca/30 text-evoca hover:bg-evoca hover:text-white flex items-center justify-center transition" aria-label="Next slide">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
                </button>
            </div>
        </div>
    </section>

    <section className="py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 flex justify-center">
                <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                    <div className="absolute inset-0 bg-gradient-to-br from-evoca to-[#9E4DFF] rounded-[42px] rotate-6 opacity-90 shadow-2xl shadow-evoca/25"></div>
                    <div className="absolute inset-3 rounded-[36px] bg-gradient-to-b from-[#EDE4FF] to-[#D4C0F9] overflow-hidden flex items-center justify-center">
                        <svg className="w-full h-full object-cover" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="150" cy="128" r="56" fill="#C4B0EE"/>
                            <path d="M68 270C68 215 104 188 150 188C196 188 232 215 232 270" fill="#B29BE6"/>
                            <g stroke="#FFFFFF" strokeWidth="1.3" strokeOpacity="0.9">
                                <polygon points="150,70 112,102 122,152 150,180 178,152 188,102" fill="none"/>
                                <line x1="150" y1="70" x2="150" y2="180"/>
                                <line x1="112" y1="102" x2="188" y2="102"/>
                                <line x1="116" y1="128" x2="184" y2="128"/>
                                <line x1="122" y1="152" x2="178" y2="152"/>
                                <line x1="112" y1="102" x2="150" y2="128"/>
                                <line x1="188" y1="102" x2="150" y2="128"/>
                                <line x1="122" y1="152" x2="150" y2="128"/>
                                <line x1="178" y1="152" x2="150" y2="128"/>
                            </g>
                            <g fill="#FFFFFF">
                                <circle cx="150" cy="70" r="3.5"/>
                                <circle cx="112" cy="102" r="3"/>
                                <circle cx="188" cy="102" r="3"/>
                                <circle cx="150" cy="128" r="3.5"/>
                                <circle cx="122" cy="152" r="3"/>
                                <circle cx="178" cy="152" r="3"/>
                                <circle cx="150" cy="180" r="3.5"/>
                                <circle cx="132" cy="118" r="2.5"/>
                                <circle cx="168" cy="118" r="2.5"/>
                            </g>
                            <path d="M55 95V65H85M215 65H245V95M55 205V235H85M215 235H245V205" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                </div>
            </div>

            <div className="md:col-span-7 space-y-6">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-evoca-charcoal leading-tight">
                    Դարձիր Evocabank-ի հաճախորդ բիոմետրիկ նույնականացմամբ
                </h2>
                <p className="text-evoca-muted text-base leading-relaxed max-w-xl">
                    Ակտիվացրու QR կոդը, ներբեռնիր EvocaTOUCH հավելվածը, ստեղծիր քո հաշիվը և ստացիր քարտ
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2">
                    <div className="p-3 bg-white border-2 border-evoca-lavender rounded-2xl shadow-sm">
                        <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100" height="100" fill="white"/>
                            <rect x="6" y="6" width="28" height="28" rx="4" stroke="#6D00E6" strokeWidth="5"/>
                            <rect x="14" y="14" width="12" height="12" rx="2" fill="#6D00E6"/>
                            <rect x="66" y="6" width="28" height="28" rx="4" stroke="#6D00E6" strokeWidth="5"/>
                            <rect x="74" y="14" width="12" height="12" rx="2" fill="#6D00E6"/>
                            <rect x="6" y="66" width="28" height="28" rx="4" stroke="#6D00E6" strokeWidth="5"/>
                            <rect x="14" y="74" width="12" height="12" rx="2" fill="#6D00E6"/>
                            <rect x="42" y="10" width="8" height="8" rx="1" fill="#6D00E6"/>
                            <rect x="42" y="26" width="8" height="16" rx="1" fill="#6D00E6"/>
                            <rect x="10" y="44" width="16" height="8" rx="1" fill="#6D00E6"/>
                            <rect x="36" y="44" width="28" height="12" rx="2" fill="#6D00E6"/>
                            <rect x="72" y="44" width="18" height="8" rx="1" fill="#6D00E6"/>
                            <rect x="44" y="66" width="14" height="8" rx="1" fill="#6D00E6"/>
                            <rect x="66" y="66" width="26" height="10" rx="1" fill="#6D00E6"/>
                            <rect x="46" y="82" width="10" height="10" rx="1" fill="#6D00E6"/>
                            <rect x="72" y="82" width="20" height="10" rx="1" fill="#6D00E6"/>
                        </svg>
                    </div>
                    <button onClick={() => window.openToast('Բացվում է բիոմետրիկ նույնականացման ուղեցույցը')} className="bg-evoca hover:bg-evoca-dark text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-lg shadow-evoca/25 transition transform hover:-translate-y-0.5">
                        Իմանալ ավելին
                    </button>
                </div>
            </div>
        </div>
    </section>

    <section id="best" className="relative py-20 lg:py-24 overflow-hidden bg-[#6D00E6]">
        <div className="absolute top-0 left-0 right-0 -translate-y-[1px] pointer-events-none">
            <svg viewBox="0 0 1440 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 sm:h-20">
                <path d="M0 0H1440V30C1200 95 920 0 600 45C320 85 120 35 0 10V0Z" fill="#FFFFFF"/>
            </svg>
        </div>

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10 pt-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-72 sm:w-80 h-80 sm:h-96 flex items-center justify-center">
                        <div className="absolute w-64 h-64 rounded-full bg-purple-400/30 blur-2xl"></div>
                        <svg className="relative z-10 w-64 h-80 drop-shadow-2xl" viewBox="0 0 240 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="75" y="255" width="90" height="22" rx="4" fill="#EDE4FF"/>
                            <rect x="85" y="242" width="70" height="14" rx="2" fill="#FFFFFF"/>
                            <path d="M40 242C48 188 78 165 120 165C162 165 192 188 200 242H40Z" fill="url(#marbleGrad)"/>
                            <rect x="102" y="132" width="36" height="40" rx="10" fill="#E3D6FF"/>
                            <ellipse cx="120" cy="96" rx="42" ry="52" fill="url(#marbleGrad)"/>
                            <path d="M78 88C75 62 94 40 120 40C146 40 165 62 162 88C152 68 136 58 120 58C104 58 88 68 78 88Z" fill="#FFFFFF" opacity="0.85"/>
                            <circle cx="195" cy="80" r="10" fill="#F472B6"/>
                            <polygon points="45,110 65,90 70,120" fill="#C4B5FD" opacity="0.8"/>
                            <defs>
                                <linearGradient id="marbleGrad" x1="60" y1="50" x2="180" y2="250" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#FFFFFF"/>
                                    <stop offset="1" stopColor="#C8B2F5"/>
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>

                <div className="lg:col-span-7 space-y-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">Լավագույնն Evocabank-ից</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="bg-white rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition duration-200">
                            <span className="inline-block text-[11px] font-semibold bg-evoca-lavender text-evoca px-3 py-1 rounded-full mb-3">Թվային քարտեր</span>
                            <h3 className="text-lg font-bold text-evoca-charcoal mb-2">Evoca Digital քարտ</h3>
                            <p className="text-sm text-evoca-muted leading-relaxed">
                                Պատվիրիր անվճար թվային քարտ EvocaTOUCH հավելվածում և կատարիր անհպում վճարումներ ակնթարթորեն։
                            </p>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition duration-200">
                            <span className="inline-block text-[11px] font-semibold bg-evoca-lavender text-evoca px-3 py-1 rounded-full mb-3">Նվեր քարտեր</span>
                            <h3 className="text-lg font-bold text-evoca-charcoal mb-2">Evoca Gift Card</h3>
                            <p className="text-sm text-evoca-muted leading-relaxed">
                                Նվիրիր ազատ ընտրության հնարավորություն քո սիրելիներին ցանկացած տոնի կամ առիթի համար։
                            </p>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition duration-200">
                            <span className="inline-block text-[11px] font-semibold bg-evoca-lavender text-evoca px-3 py-1 rounded-full mb-3">Նոր հավելված</span>
                            <h3 className="text-lg font-bold text-evoca-charcoal mb-2">EvocaTOUCH 2</h3>
                            <p className="text-sm text-evoca-muted leading-relaxed">
                                Թարմացված դիզայն, ավելի արագ գործարքներ և նորարարական ֆինանսական գործիքներ մեկ հավելվածում։
                            </p>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition duration-200">
                            <span className="inline-block text-[11px] font-semibold bg-evoca-lavender text-evoca px-3 py-1 rounded-full mb-3">Օնլայն վճարումներ</span>
                            <h3 className="text-lg font-bold text-evoca-charcoal mb-2">Արագ online վճարումներ</h3>
                            <p className="text-sm text-evoca-muted leading-relaxed">
                                Կատարիր կոմունալ, պետական և այլ վճարումներ 24/7 ռեժիմով՝ աշխարհի ցանկացած կետից։
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="cards" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-3 flex flex-col items-center space-y-3">
                    <button id="cardUpBtn" className="w-9 h-9 rounded-full bg-evoca-lavender hover:bg-evoca hover:text-white text-evoca flex items-center justify-center transition" aria-label="Previous card">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"/></svg>
                    </button>

                    <div id="cardThumbs" className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible no-scrollbar py-2 px-1 w-full items-center">
                    </div>

                    <button id="cardDownBtn" className="w-9 h-9 rounded-full bg-evoca-lavender hover:bg-evoca hover:text-white text-evoca flex items-center justify-center transition" aria-label="Next card">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                </div>

                <div className="lg:col-span-5 flex justify-center card-stage">
                    <div id="showcaseCard" className="card-3d relative w-full max-w-[390px] aspect-[1.586/1] rounded-2xl p-6 sm:p-7 text-white shadow-2xl flex flex-col justify-between cursor-pointer select-none overflow-hidden" style={{background: "linear-gradient(135deg, #211D2B 0%, #3E3354 100%)"}}>
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 pointer-events-none"></div>
                        <div className="flex items-center justify-between relative z-10">
                            <span className="font-extrabold tracking-tight text-xl">evoca</span>
                            <svg className="w-6 h-6 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"/></svg>
                        </div>
                        <div className="space-y-3 relative z-10">
                            <div className="w-11 h-8 rounded-md bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-600 opacity-90 shadow-inner"></div>
                            <div id="showcaseCardNumber" className="font-mono text-lg sm:text-xl tracking-widest opacity-95">
                                5300 2345 6000 7890
                            </div>
                        </div>
                        <div className="flex items-end justify-between relative z-10">
                            <div>
                                <div className="text-[9px] uppercase tracking-wider opacity-70">Card Holder</div>
                                <div className="text-xs font-semibold tracking-wider">NAME SURNAME</div>
                            </div>
                            <div id="showcaseCardBrand" className="text-xl font-extrabold italic tracking-tight">ArCa</div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-5 text-center lg:text-left">
                    <h3 id="showcaseCardTitle" className="text-3xl font-bold text-evoca-charcoal">Arca Classic</h3>
                    <p id="showcaseCardDesc" className="text-sm sm:text-base text-evoca-muted leading-relaxed">
                        Ձեռք բեր Arca Classic քարտ և կատարիր անկանխիկ գործարքներ՝ օգտվելով բոլոր հիմնական բանկային ծառայություններից Հայաստանում և արտերկրում։
                    </p>
                    <div>
                        <button onClick={() => window.openToast('Բացվում են քարտի մանրամասները')} className="bg-evoca hover:bg-evoca-dark text-white font-semibold text-sm px-8 py-3 rounded-full shadow-lg shadow-evoca/20 transition transform hover:-translate-y-0.5">
                            Մանրամասն
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="calculator" className="py-16 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-evoca-charcoal mb-8">Հաշվիչներ</h2>

            <div className="bg-[#F7F3FF] rounded-3xl p-6 sm:p-10 shadow-sm border border-purple-100">
                <div className="flex space-x-6 border-b border-purple-200/70 mb-8">
                    <button id="tabLoan" className="calc-tab pb-3 text-base font-bold text-evoca border-b-2 border-evoca transition">Վարկ</button>
                    <button id="tabDeposit" className="calc-tab pb-3 text-base font-semibold text-evoca-muted border-b-2 border-transparent hover:text-evoca transition">Ավանդ</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    <div className="bg-white rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                            <span id="calcAmountLabel" className="text-xs font-medium text-evoca-muted">Վարկի գումար</span>
                            <span id="calcAmountVal" className="text-lg font-bold text-evoca-charcoal">5 000 000 ֏</span>
                        </div>
                        <input id="calcAmountSlider" type="range" min="100000" max="50000000" step="100000" value="5000000" className="evoca-slider" />
                        <div className="flex justify-between text-[11px] text-evoca-muted mt-2">
                            <span>100,000</span>
                            <span>50,000,000</span>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-xs font-medium text-evoca-muted">Ժամկետ</span>
                            <span id="calcTermVal" className="text-lg font-bold text-evoca-charcoal">24 ամիս</span>
                        </div>
                        <input id="calcTermSlider" type="range" min="1" max="120" step="1" value="24" className="evoca-slider" />
                        <div className="flex justify-between text-[11px] text-evoca-muted mt-2">
                            <span>1 ամիս</span>
                            <span>120 ամիս</span>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-xs font-medium text-evoca-muted">Տարեկան տոկոսադրույք</span>
                            <span id="calcRateVal" className="text-lg font-bold text-evoca-charcoal">12%</span>
                        </div>
                        <input id="calcRateSlider" type="range" min="1" max="50" step="0.5" value="12" className="evoca-slider" />
                        <div className="flex justify-between text-[11px] text-evoca-muted mt-2">
                            <span>1%</span>
                            <span>50%</span>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col justify-center h-full">
                        <span className="text-xs font-medium text-evoca-muted mb-3">Մարման ձև</span>
                        <div className="flex items-center space-x-6">
                            <label className="flex items-center space-x-2 cursor-pointer text-sm font-medium">
                                <input type="radio" name="repayType" value="equal" checked className="accent-[#6D00E6] w-4 h-4" />
                                <span>Զատատական</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer text-sm font-medium">
                                <input type="radio" name="repayType" value="annuity" className="accent-[#6D00E6] w-4 h-4" />
                                <span>Անուիտետ</span>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div id="calcResult" className="grid grid-cols-3 gap-4 sm:gap-8 w-full sm:w-auto">
                        <div>
                            <div id="resLabel1" className="text-[11px] text-evoca-muted">Ամսական վճար</div>
                            <div id="resMonthly" className="text-lg sm:text-xl font-bold text-evoca">235 367 ֏</div>
                        </div>
                        <div>
                            <div id="resLabel2" className="text-[11px] text-evoca-muted">Ընդամենը մարում</div>
                            <div id="resTotal" className="text-lg sm:text-xl font-bold text-evoca-charcoal">5 648 808 ֏</div>
                        </div>
                        <div>
                            <div id="resLabel3" className="text-[11px] text-evoca-muted">Ընդամենը տոկոս</div>
                            <div id="resInterest" className="text-lg sm:text-xl font-bold text-evoca-charcoal">648 808 ֏</div>
                        </div>
                    </div>

                    <button id="calcBtn" className="w-full sm:w-auto bg-evoca hover:bg-evoca-dark text-white font-semibold text-sm px-12 py-3.5 rounded-full shadow-lg shadow-evoca/25 transition transform hover:-translate-y-0.5">
                        Հաշվել
                    </button>
                </div>
            </div>
        </div>
    </section>

    <section id="mobile-banking" className="relative py-20 bg-[#6D00E6] overflow-hidden mt-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-6 flex items-end justify-center relative">
                <div className="w-full max-w-[440px]">
                    <div className="bg-[#1F1B24] rounded-t-2xl p-2.5 shadow-2xl border border-gray-700">
                        <div className="bg-gradient-to-br from-[#F7F3FF] to-[#E6D6FF] rounded-lg aspect-[16/10] p-4 flex flex-col justify-between overflow-hidden relative">
                            <div className="flex items-center justify-between">
                                <span className="text-evoca font-extrabold text-sm">evoca</span>
                                <div className="flex space-x-1.5">
                                    <div className="w-2 h-2 rounded-full bg-evoca/30"></div>
                                    <div className="w-2 h-2 rounded-full bg-evoca/30"></div>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-2 my-auto">
                                <div className="bg-white rounded-xl p-2.5 shadow-sm col-span-2">
                                    <div className="h-2 w-12 bg-evoca/20 rounded mb-1.5"></div>
                                    <div className="h-4 w-24 bg-evoca rounded"></div>
                                </div>
                                <div className="bg-evoca rounded-xl p-2.5 shadow-sm text-white flex items-center justify-center font-bold text-lg">
                                    %
                                </div>
                            </div>
                            <div className="h-2 bg-purple-200 rounded-full w-2/3"></div>
                        </div>
                    </div>
                    <div className="bg-gray-300 h-3 rounded-b-xl mx-auto w-[106%] -ml-[3%] shadow-lg"></div>
                </div>

                <div className="hidden sm:flex w-28 h-56 bg-[#1F1B24] rounded-3xl p-1.5 shadow-2xl border border-gray-700 -ml-14 mb-1 z-20 flex-col">
                    <div className="w-10 h-1.5 bg-gray-700 rounded-full mx-auto mb-1"></div>
                    <div className="bg-gradient-to-b from-evoca to-[#9B4DFF] rounded-2xl flex-1 flex flex-col items-center justify-center text-white p-2">
                        <span className="font-extrabold text-sm">evoca</span>
                        <span className="text-[9px] opacity-80 mt-1">TOUCH</span>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-6 text-white space-y-6">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">Օնլայն և մոբայլ բանկինգ</h2>
                <p className="text-purple-100 text-sm sm:text-base leading-relaxed max-w-lg">
                    Evocabank-ը առաջատար թվային բանկ է, որը մշտապես ներդնում է նորարարական տեխնոլոգիաներ՝ ապահովելով հարմարավետ և անվտանգ սպասարկում 24/7։
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2">
                    <div className="bg-white p-2.5 rounded-2xl shadow-md">
                        <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
                            <rect width="100" height="100" fill="white"/>
                            <rect x="6" y="6" width="28" height="28" rx="4" stroke="#6D00E6" strokeWidth="6"/>
                            <rect x="66" y="6" width="28" height="28" rx="4" stroke="#6D00E6" strokeWidth="6"/>
                            <rect x="6" y="66" width="28" height="28" rx="4" stroke="#6D00E6" strokeWidth="6"/>
                            <rect x="44" y="44" width="16" height="16" rx="2" fill="#6D00E6"/>
                            <rect x="68" y="68" width="22" height="22" rx="2" fill="#6D00E6"/>
                        </svg>
                    </div>
                    <div className="flex flex-col space-y-3">
                        <button onClick={() => window.openToast('Բացվում է App Store-ը')} className="bg-black hover:bg-gray-900 text-white px-5 py-2.5 rounded-xl flex items-center space-x-2.5 shadow-lg transition">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.07-.52 2.71-1.3z"/></svg>
                            <div className="text-left leading-tight">
                                <div className="text-[9px] opacity-80">Download on the</div>
                                <div className="text-xs font-bold">App Store</div>
                            </div>
                        </button>
                        <button onClick={() => window.openToast('Բացվում է Google Play-ը')} className="bg-black hover:bg-gray-900 text-white px-5 py-2.5 rounded-xl flex items-center space-x-2.5 shadow-lg transition">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5.31 0 .61.1.86.28l14.07 8.5c.71.43.71 1.46 0 1.89l-14.07 8.5c-.25.18-.55.28-.86.28-.83 0-1.5-.67-1.5-1.5z"/></svg>
                            <div className="text-left leading-tight">
                                <div className="text-[9px] opacity-80">GET IT ON</div>
                                <div className="text-xs font-bold">Google Play</div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-5">
                <h2 className="text-3xl font-bold text-evoca-charcoal">Գործընկերներ</h2>
                <p className="text-sm text-evoca-muted leading-relaxed">
                    Evocabank-ը համագործակցում է առաջատար տեղական և միջազգային ընկերությունների հետ՝ առաջարկելով լավագույն պայմանները։
                </p>
                <button onClick={() => window.openToast('Բացվում է գործընկերների ամբողջական ցանկը')} className="bg-evoca-lavender hover:bg-evoca text-evoca hover:text-white font-semibold text-sm px-6 py-2.5 rounded-full transition">
                    Բոլոր գործընկերները
                </button>
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white border border-gray-100 rounded-2xl h-28 flex items-center justify-center shadow-sm hover:shadow-md transition font-black text-2xl tracking-wider text-evoca-charcoal">CHiP</div>
                <div className="bg-white border border-gray-100 rounded-2xl h-28 flex items-center justify-center shadow-sm hover:shadow-md transition font-extrabold text-2xl tracking-widest text-evoca">IMIR</div>
                <div className="bg-white border border-gray-100 rounded-2xl h-28 flex items-center justify-center shadow-sm hover:shadow-md transition font-bold text-lg tracking-widest text-gray-700">DIGNISI</div>
                <div className="bg-white border border-gray-100 rounded-2xl h-28 flex items-center justify-center shadow-sm hover:shadow-md transition font-black text-2xl text-evoca-dark">WIZZY</div>
            </div>
        </div>
    </section>

    <section className="py-16 bg-[#F9F8FC]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                <h2 className="text-3xl font-bold text-evoca-charcoal">Վերջին նորությունները</h2>
                <button onClick={() => window.openToast('Բացվում են բոլոր նորությունները')} className="border border-evoca/40 text-evoca hover:bg-evoca hover:text-white font-semibold text-sm px-6 py-2.5 rounded-full transition">
                    Բոլոր նորությունները
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition group cursor-pointer">
                    <div className="h-48 bg-gradient-to-br from-[#F3E8FF] to-[#E0C3FC] flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-xs font-bold uppercase tracking-widest text-evoca mb-1">Donation</span>
                        <span className="text-3xl font-extrabold text-evoca">1 000 000 ֏</span>
                        <span className="text-xs text-evoca-muted mt-1">for the street dogs of Dilijan</span>
                    </div>
                    <div className="p-6 space-y-3">
                        <span className="inline-block text-[11px] font-semibold bg-evoca-lavender text-evoca px-3 py-1 rounded-full">CSR</span>
                        <h3 className="text-base font-bold text-evoca-charcoal group-hover:text-evoca transition leading-snug">
                            Evocabank-ը աջակցում է Dilidogs City նախաձեռնությանը
                        </h3>
                        <div className="text-xs text-evoca-muted pt-1">05.06.2026</div>
                    </div>
                </article>

                <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition group cursor-pointer">
                    <div className="h-48 bg-gradient-to-br from-[#EDE9FE] to-[#DDD6FE] flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-xs font-semibold uppercase tracking-widest text-evoca-muted">Partner</span>
                        <span className="text-3xl font-extrabold text-evoca mt-1">evoca</span>
                        <span className="text-[11px] font-medium text-evoca-charcoal mt-1">SYMPHONIC DILIJAN</span>
                    </div>
                    <div className="p-6 space-y-3">
                        <span className="inline-block text-[11px] font-semibold bg-evoca-lavender text-evoca px-3 py-1 rounded-full">CSR</span>
                        <h3 className="text-base font-bold text-evoca-charcoal group-hover:text-evoca transition leading-snug">
                            Evocabank-ը՝ «Սիմֆոնիկ Դիլիջան» համերգի հովանավոր
                        </h3>
                        <div className="text-xs text-evoca-muted pt-1">04.09.2026</div>
                    </div>
                </article>

                <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition group cursor-pointer">
                    <div className="h-48 bg-gradient-to-br from-[#E5E0EE] to-[#D1C4E9] flex items-center justify-center p-6">
                        <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-xl shadow text-center">
                            <span className="block text-xs font-bold text-evoca">PREMIUM BRANCH</span>
                            <span className="text-[11px] text-evoca-muted">Evocabank Yerevan</span>
                        </div>
                    </div>
                    <div className="p-6 space-y-3">
                        <span className="inline-block text-[11px] font-semibold bg-purple-100 text-evoca-dark px-3 py-1 rounded-full">Բանկային</span>
                        <h3 className="text-base font-bold text-evoca-charcoal group-hover:text-evoca transition leading-snug">
                            Բացվեց Evocabank-ի Premium մասնաճյուղը
                        </h3>
                        <div className="text-xs text-evoca-muted pt-1">28.08.2026</div>
                    </div>
                </article>
            </div>
        </div>
    </section>

    <section id="rates" className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
                <div className="flex flex-wrap gap-5 border-b border-gray-100 pb-3 mb-6 text-sm">
                    <button className="rate-tab font-bold text-evoca border-b-2 border-evoca pb-3 -mb-[13px]" data-mode="cash">Կանխիկ</button>
                    <button className="rate-tab font-medium text-evoca-muted hover:text-evoca pb-3 -mb-[13px]" data-mode="noncash">Անկանխիկ</button>
                    <button className="rate-tab font-medium text-evoca-muted hover:text-evoca pb-3 -mb-[13px]" data-mode="gold">Ոսկու փոխարժեք</button>
                    <button className="rate-tab font-medium text-evoca-muted hover:text-evoca pb-3 -mb-[13px]" data-mode="goldcash">Ոսկու կանխիկ մուտք</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="space-y-3">
                        <div className="grid grid-cols-3 text-xs text-evoca-muted font-medium px-2">
                            <span>Արժույթ</span>
                            <span className="text-right">Առք</span>
                            <span className="text-right">Վաճառք</span>
                        </div>
                        <div className="grid grid-cols-3 items-center bg-[#F9F8FC] rounded-xl px-3 py-3 text-sm font-semibold">
                            <span className="flex items-center space-x-2">
                                <span className="w-6 h-6 rounded-full bg-blue-100 text-xs flex items-center justify-center">🇺🇸</span>
                                <span>USD</span>
                            </span>
                            <span className="text-right" id="rateUsdBuy">355</span>
                            <span className="text-right" id="rateUsdSell">360</span>
                        </div>
                        <div className="grid grid-cols-3 items-center bg-[#F9F8FC] rounded-xl px-3 py-3 text-sm font-semibold">
                            <span className="flex items-center space-x-2">
                                <span className="w-6 h-6 rounded-full bg-indigo-100 text-xs flex items-center justify-center">🇪🇺</span>
                                <span>EUR</span>
                            </span>
                            <span className="text-right" id="rateEurBuy">377</span>
                            <span className="text-right" id="rateEurSell">388</span>
                        </div>
                        <div className="grid grid-cols-3 items-center bg-[#F9F8FC] rounded-xl px-3 py-3 text-sm font-semibold">
                            <span className="flex items-center space-x-2">
                                <span className="w-6 h-6 rounded-full bg-red-100 text-xs flex items-center justify-center">🇷🇺</span>
                                <span>RUB</span>
                            </span>
                            <span className="text-right" id="rateRubBuy">4.08</span>
                            <span className="text-right" id="rateRubSell">4.30</span>
                        </div>
                    </div>

                    <div className="bg-[#F7F3FF] rounded-2xl p-5 space-y-4">
                        <div>
                            <label className="block text-xs text-evoca-muted mb-1">Ունեմ</label>
                            <div className="flex bg-white rounded-xl overflow-hidden border border-purple-100">
                                <input id="convFromAmount" type="number" value="1000" min="0" className="w-full px-3 py-2.5 text-sm font-bold outline-none" />
                                <select id="convFromCurr" className="bg-transparent px-3 text-sm font-bold text-evoca outline-none cursor-pointer">
                                    <option value="AMD" selected>AMD</option>
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="RUB">RUB</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs text-evoca-muted mb-1">Կստանամ</label>
                            <div className="flex bg-white rounded-xl overflow-hidden border border-purple-100">
                                <input id="convToAmount" type="text" readOnly className="w-full px-3 py-2.5 text-sm font-bold text-evoca outline-none bg-gray-50/50" />
                                <select id="convToCurr" className="bg-transparent px-3 text-sm font-bold text-evoca outline-none cursor-pointer">
                                    <option value="AMD">AMD</option>
                                    <option value="USD" selected>USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="RUB">RUB</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="branches" className="lg:col-span-4 rounded-3xl bg-[#F2F0F7] border border-gray-100 shadow-sm p-6 flex flex-col justify-between relative overflow-hidden min-h-[280px]">
                <div className="absolute inset-0 opacity-30" style={{backgroundImage: "linear-gradient(to right, #d1c4e9 1px, transparent 1px), linear-gradient(to bottom, #d1c4e9 1px, transparent 1px)", backgroundSize: "28px 28px"}}></div>

                <div className="relative z-10">
                    <h3 className="text-xl font-bold text-evoca-charcoal">Մեր հասցեները</h3>
                    <p className="text-xs text-evoca-muted mt-1">Գտիր մոտակա մասնաճյուղը կամ բանկոմատը</p>
                </div>

                <div className="relative z-10 flex justify-center my-6">
                    <div className="w-14 h-14 rounded-full bg-evoca text-white flex items-center justify-center shadow-xl shadow-evoca/30 animate-float">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    </div>
                </div>

                <div className="relative z-10">
                    <button onClick={() => window.openToast('Բացվում է մասնաճյուղերի քարտեզը')} className="w-full bg-evoca hover:bg-evoca-dark text-white font-semibold text-sm py-3 rounded-full shadow-md transition">
                        Դիտել քարտեզը
                    </button>
                </div>
            </div>
        </div>
    </section>

    <section className="py-16 bg-[#F9F8FC]">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 text-center space-y-6">
            <div className="flex justify-center space-x-1 text-amber-400">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/></svg>
                <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/></svg>
                <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/></svg>
                <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/></svg>
                <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/></svg>
            </div>
            <p className="text-base sm:text-lg text-evoca-charcoal leading-relaxed font-medium">
                «Իմ գործունեության մեջ կարևորագույնը արագությունն ու հարմարավետությունն է։ Evocabank-ը առաջարկում է ժամանակակից լուծումներ, որոնք թույլ են տալիս կառավարել ֆինանսները մեկ հպումով։»
            </p>
            <div>
                <div className="font-bold text-evoca-charcoal">Կամո Թովմասյան</div>
                <div className="text-xs text-evoca-muted mt-0.5">KAMOBLOG մեդիա հարթակի հիմնադիր, Influencer</div>
            </div>
            <div className="flex justify-center space-x-2 pt-2">
                <span className="w-6 h-2 rounded-full bg-evoca"></span>
                <span className="w-2 h-2 rounded-full bg-purple-200"></span>
                <span className="w-2 h-2 rounded-full bg-purple-200"></span>
            </div>
        </div>
    </section>

    <footer className="bg-white border-t border-gray-100 pt-14 pb-10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-100">
                <div className="space-y-4">
                    <div className="text-2xl font-extrabold tracking-tight text-evoca">evoca<span className="font-light text-evoca-charcoal">BANK</span></div>
                    <p className="text-xs text-evoca-muted leading-relaxed">
                        ք. Երևան, 0010,<br />Հանրապետության 44/2
                    </p>
                    <p className="text-[11px] text-evoca-muted">
                        Evocabank-ը վերահսկվում է ՀՀ Կենտրոնական բանկի կողմից։
                    </p>
                </div>

                <div className="space-y-2.5 text-sm">
                    <div className="font-bold text-evoca-charcoal mb-3">Բանկի մասին</div>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Մեր մասին</a>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Ղեկավարություն</a>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Կարիերա</a>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Նորություններ</a>
                </div>

                <div className="space-y-2.5 text-sm">
                    <div className="font-bold text-evoca-charcoal mb-3">Օգտակար հղումներ</div>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Սակագներ</a>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Հաշվետվություններ</a>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Հաճախ տրվող հարցեր</a>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Իրավական ակտեր</a>
                </div>

                <div className="space-y-2.5 text-sm">
                    <div className="font-bold text-evoca-charcoal mb-3">Այլ հղումներ</div>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">EvocaONLINE</a>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Անվտանգություն</a>
                    <a href="#" className="block text-evoca-muted hover:text-evoca">Գաղտնիության քաղաքականություն</a>
                </div>

                <div className="space-y-4">
                    <div className="font-bold text-evoca-charcoal text-sm">Կապ մեզ հետ</div>
                    <a href="tel:+37410605555" className="block text-lg font-bold text-evoca">+374 10 605555</a>
                    <a href="tel:8444" className="block text-sm font-semibold text-evoca-charcoal">8444</a>
                    <div className="flex space-x-3 pt-1">
                        <a href="#" className="w-8 h-8 rounded-full bg-evoca-lavender text-evoca flex items-center justify-center hover:bg-evoca hover:text-white transition text-xs font-bold">f</a>
                        <a href="#" className="w-8 h-8 rounded-full bg-evoca-lavender text-evoca flex items-center justify-center hover:bg-evoca hover:text-white transition text-xs font-bold">in</a>
                        <a href="#" className="w-8 h-8 rounded-full bg-evoca-lavender text-evoca flex items-center justify-center hover:bg-evoca hover:text-white transition text-xs font-bold">ig</a>
                    </div>
                </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-evoca-muted">
                <div>© 1990 – 2026 Evocabank. Բոլոր իրավունքները պաշտպանված են։</div>
                <div className="flex items-center space-x-4 font-semibold opacity-70">
                    <span>VISA</span>
                    <span>Mastercard</span>
                    <span>ArCa</span>
                    <span>UnionPay</span>
                </div>
            </div>
        </div>
    </footer>

    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end space-y-3">
        <div id="chatPopup" className="hidden w-80 bg-white rounded-3xl shadow-2xl border border-purple-100 overflow-hidden">
            <div className="bg-evoca text-white p-4 flex items-center justify-between">
                <div>
                    <div className="font-bold text-sm">Evocabank Օնլայն Չատ</div>
                    <div className="text-[11px] opacity-80">Մենք օնլայն ենք 24/7</div>
                </div>
                <button id="closeChatBtn" className="text-white/80 hover:text-white text-xl leading-none">&times;</button>
            </div>
            <div id="chatMessages" className="p-4 h-48 overflow-y-auto space-y-3 bg-[#F9F8FC] text-xs">
                <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm text-evoca-charcoal max-w-[85%]">
                    Բարև Ձեզ 👋 Ինչո՞վ կարող ենք օգնել Ձեզ այսօր։
                </div>
            </div>
            <form id="chatForm" className="p-3 border-t border-gray-100 flex space-x-2">
                <input id="chatInput" type="text" placeholder="Գրեք Ձեր հարցը..." className="flex-1 text-xs px-3 py-2 rounded-full bg-[#F5F2FA] outline-none" />
                <button type="submit" className="bg-evoca text-white px-4 py-2 rounded-full text-xs font-semibold hover:bg-evoca-dark transition">Ուղարկել</button>
            </form>
        </div>

        <button id="chatToggleBtn" className="bg-evoca hover:bg-evoca-dark text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-full shadow-2xl shadow-evoca/40 flex items-center space-x-2 transition transform hover:scale-105">
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse"></span>
            <span>Գրեք մեզ, մենք օնլայն ենք !</span>
        </button>
    </div>

    <div id="toast" className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-evoca-charcoal text-white text-xs sm:text-sm px-6 py-3 rounded-full shadow-xl opacity-0 pointer-events-none transition-opacity duration-300 z-50"></div>

    

    </>
  );
}
export default Home;