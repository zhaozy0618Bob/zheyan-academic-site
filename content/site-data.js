/* ============================================================
 * 内容与外观分离：全站文字、图片、PDF、视频与链接集中在此文件。
 * 修改内容只需编辑本文件，不必改动 HTML 模板、CSS 或渲染脚本。
 * 双语字段使用 bi(中文, English)；纯展示文本直接写字符串。
 * ============================================================ */
(function () {
  function bi(zh, en) {
    return { zh: zh, en: en };
  }

  var INSTAGRAM = "https://www.instagram.com/bob_zheyanzhao?fqnt=MWw2cDdueTJyYnFwaQ==&utm_source=ig_contact_invite";
  var GITHUB = "https://github.com/zhaozy0618Bob";
  var EMAIL = "mailto:2023315622@stu.ynau.edu.cn";
  var TEL = "tel:+8617355516919";
  var XHS = "https://www.xiaohongshu.com/user/profile/6200ebac000000001000cfbd";
  var BILI = "https://space.bilibili.com/397835449";

  window.SITE_DATA = {
    site: {
      themeColor: "#f6f3eb",
      brand: {
        mark: "ZZ",
        name: "Zheyan Zhao",
        tagline: bi("农业 · 供应链 · 持续学习", "Agriculture · Supply chains · Learning")
      },
      motto: bi("跟随问题，持续学习", "Following questions, learning in public"),
      contactLinks: [
        { icon: "github", href: GITHUB, label: bi("GitHub", "GitHub"), external: true },
        { icon: "mail", href: EMAIL, label: bi("发送邮件", "Send email") },
        { icon: "phone", href: TEL, label: bi("电话", "Phone") },
        { icon: "wechat", copy: "zhaozy0618", label: bi("复制微信号", "Copy WeChat ID") },
        { icon: "instagram", href: INSTAGRAM, label: bi("Instagram", "Instagram"), external: true },
        { icon: "xiaohongshu", href: XHS, label: bi("小红书", "Xiaohongshu"), external: true },
        { icon: "bilibili", href: BILI, label: bi("哔哩哔哩", "Bilibili"), external: true }
      ],
      nav: [
        { key: "index", href: "index.html", label: bi("关于我", "About") },
        { key: "projects", href: "projects.html", label: bi("项目", "Projects") },
        { key: "notes", href: "notes.html", label: bi("笔记", "Notes") },
        { key: "courses", href: "courses.html", label: bi("课程", "Courses") },
        { key: "beyond", href: "beyond.html", label: bi("生活与兴趣", "Beyond") }
      ],
      footer: {
        brand: "Zheyan Zhao · 赵喆彦",
        tagline: bi("在农业、供应链、学习与生活之间持续记录。", "A continuing record across agriculture, supply chains, learning, and everyday life."),
        exploreHeading: bi("浏览", "Explore"),
        contactHeading: bi("联系", "Contact"),
        bottom: bi("保留过程，也保留好奇心。", "Keeping the process, and the curiosity."),
        contacts: [
          { href: EMAIL, text: "2023315622@stu.ynau.edu.cn" },
          { href: TEL, text: "+86 173 5551 6919" },
          { copy: "zhaozy0618", text: "WeChat · zhaozy0618" },
          { href: GITHUB, text: "GitHub", external: true },
          { href: INSTAGRAM, text: "Instagram", external: true },
          { href: XHS, text: bi("小红书", "Xiaohongshu"), external: true },
          { href: BILI, text: "Bilibili", external: true }
        ]
      }
    },

    pages: {
      /* ---------------- 关于我 ---------------- */
      index: {
        titleZh: "赵喆彦 | 农业、供应链与持续学习",
        titleEn: "Zheyan Zhao | Agriculture, Supply Chains & Learning",
        description: "赵喆彦的个人主页，记录农业、供应链、项目、学习、中文课程与生活观察。",
        h1: bi("关于我", "About Me"),
        introHero: {
          kicker: bi("农业经济 · 供应链 · 内容与观察", "Agricultural economics · Supply chains · Observation"),
          h2: bi("你好，我是喆彦。", "Hi, I’m Zheyan."),
          lead: bi("我喜欢从真实问题出发，慢慢弄清楚一个系统怎样运转。", "I like starting with real questions and taking time to understand how a system actually works."),
          paragraphs: [
            bi(
              "我在云南农业大学国际学院学习农林经济管理，也持续接触供应链、数据分析、跨境贸易、内容表达和中文教学。这里不是一份在线简历，而是一处记录我怎样理解问题、做项目、学习和观察生活的地方。",
              "I study Agricultural and Forestry Economics at Yunnan Agricultural University’s International College, with continuing interests in supply chains, data analysis, cross-border trade, communication, and Chinese teaching. This is not an online CV. It is a place to record how I understand questions, build projects, learn, and observe everyday life."
            )
          ],
          actions: [
            { href: "projects.html", style: "solid", icon: "arrow", label: bi("看看项目", "Explore projects") },
            { href: "notes.html", style: "text", icon: "arrow", label: bi("去读笔记", "Read notes") }
          ],
          monogram: {
            big: "ZZ",
            caption: bi("在问题、田野与日常之间记录学习。", "Learning between questions, fieldwork, and everyday life."),
            facts: [
              { dt: bi("所在", "Based in"), dd: bi("中国云南", "Yunnan, China") },
              { dt: bi("正在", "Currently"), dd: bi("农林经济管理本科", "BSc Agricultural & Forestry Economics") },
              { dt: bi("关注", "Focus"), dd: bi("农业、供应链与学习表达", "Agriculture, supply chains, and learning in public") }
            ]
          }
        },
        focusSection: {
          kicker: bi("我现在怎样学习", "How I learn now"),
          h2: bi("从问题开始，而不是从标签开始", "Start with questions, not labels"),
          cards: [
            {
              index: "01",
              h3: bi("真实问题与田野", "Real questions and fieldwork"),
              p: bi("先理解业务如何运转，再决定用什么数据和方法。咖啡、花卉、跨境电商、餐饮与零售供应链项目都从这里开始。", "Understand how the work happens before choosing data and methods. My coffee, flower, e-commerce, restaurant, and retail supply-chain projects all begin here.")
            },
            {
              index: "02",
              h3: bi("供应链与实践", "Supply chains in practice"),
              p: bi("采购、仓储、对账和跨境运营让我看到，分析必须回到真实的成本和协作关系中。", "Procurement, warehousing, reconciliation, and cross-border operations show me that analysis has to return to real costs and coordination.")
            },
            {
              index: "03",
              h3: bi("公开记录学习", "Learning in public"),
              p: bi("我把方法、工具、阅读和未完成的想法写下来，让这个网站保留过程，而不只展示结果。", "I write down methods, tools, readings, and unfinished ideas so this site keeps the process, not only the outcome.")
            }
          ]
        },
        timelineSection: {
          kicker: bi("精选成长时间轴", "Selected journey"),
          h2: bi("学习、实践与社区经历", "Learning, practice, and community"),
          intro: bi("这里只保留能够说明我如何改变的节点。更完整的经历不会全部堆在首页。", "Only the moments that explain how I changed are kept here. The homepage does not need to carry every experience."),
          items: [
            {
              dot: "NOW", now: true,
              h3: bi("整理项目材料，也持续建设这个网站", "Organising project material and building this site"),
              date: "2026 —",
              type: bi("记录 / 整理", "Documentation / Curation"),
              p: bi("在整理项目、方法和材料的同时，尝试把自己的学习过程变成可持续更新的个人空间。", "While organising projects, methods, and materials, I am turning my learning process into a personal space that can keep growing.")
            },
            {
              dot: "VP",
              h3: bi("唯品客供应链采购实习", "Supply-chain procurement internship at VIPCAKE"),
              date: "Aug — Sep 2026",
              type: bi("实践", "Practice"),
              p: bi("使用 ERP 和 Excel 处理采购、入库、对账和异常跟进，第一次把课堂里的供应链概念放进每天的工作流程。", "Used ERP and Excel for purchasing, receiving, reconciliation, and exception follow-up, bringing supply-chain concepts into everyday work.")
            },
            {
              dot: "EC",
              h3: bi("泰国 Shopee 跨境出海模拟", "Cross-border Shopee simulation for Thailand"),
              date: "Mar — May 2026",
              type: bi("项目", "Project"),
              p: bi("从市场、竞品、产品定位到直播与内容方案，完整设计一次云南农产品进入海外电商市场的模拟路径。", "Designed a simulated route to market for a Yunnan agricultural product, from consumer research and positioning to live-streaming and content.")
            },
            {
              dot: "FI",
              h3: bi("财务与中国银行实习", "Finance and Bank of China internships"),
              date: "Jan — Feb 2026",
              type: bi("实践", "Practice"),
              p: bi("接触凭证归档、单据复核、银行厅堂服务和现场巡检，学习严谨记录与跨团队沟通。", "Worked with financial archives, document checks, bank service, and site inspections, learning careful records and cross-team communication.")
            },
            {
              dot: "FR",
              h3: bi("供应链田野调研与 RCEP 咖啡研究", "Supply-chain fieldwork and RCEP coffee research"),
              date: "Sep 2025 — Jun 2026",
              type: bi("研究", "Research"),
              p: bi("走进花卉市场与餐厅门店，同时从区域贸易规则理解云南咖啡的价值链位置。", "Visited flower markets and restaurants while studying Yunnan coffee’s position within regional trade rules.")
            },
            {
              dot: "CM",
              h3: bi("校园媒体、志愿与跨文化交流", "Campus media, volunteering, and cross-cultural exchange"),
              date: "2023 — Present",
              type: bi("社区", "Community"),
              p: bi("参与校园传媒、国际交流与志愿项目，练习写作、编辑、现场沟通和多语言表达。", "Took part in campus media, international exchange, and volunteering, practising writing, editing, on-site communication, and multilingual expression.")
            },
            {
              dot: "YAU",
              h3: bi("进入云南农业大学国际学院", "Entered Yunnan Agricultural University International College"),
              date: "Sep 2023",
              type: bi("教育", "Education"),
              p: bi("开始农林经济管理本科学习，也开启对农业、商业和社会问题的持续观察。", "Began the BSc in Agricultural and Forestry Economics and a continuing interest in agriculture, business, and social questions.")
            }
          ]
        },
        projectSection: {
          kicker: bi("精选项目", "Selected work"),
          h2: bi("从问题、过程到材料", "From question to process and material"),
          intro: bi("项目页面会逐步补充照片、报告 PDF、文章和外部链接，让同一段工作可以用不同证据呈现。", "Project pages will gradually include photos, report PDFs, articles, and external links so each piece of work can be shown through different forms of evidence."),
          cards: [
            {
              coverClass: "project-cover--coffee", number: "01", mark: "RCEP<br>COFFEE",
              meta: bi("云南 · 区域经贸", "Yunnan · Regional trade"),
              tags: ["RCEP", bi("价值链", "Value chains")],
              href: "projects.html#rcep",
              h3: bi("RCEP 框架下云南咖啡产业经贸合作分析", "Yunnan’s Coffee Industry under RCEP"),
              p: bi("从贸易规则、市场结构与产业条件出发，分析云南咖啡在区域市场中的合作空间与升级方向。", "Analysing cooperation and upgrading opportunities for Yunnan coffee through trade rules, market structure, and industry conditions.")
            },
            {
              coverClass: "project-cover--lemon", number: "02", mark: "MARKET<br>ENTRY",
              meta: bi("泰国 · Shopee", "Thailand · Shopee"),
              tags: [bi("跨境电商", "E-commerce"), bi("市场进入", "Market entry")],
              href: "projects.html#lemon",
              h3: bi("云南冻干柠檬片泰国 Shopee 出海模拟", "Yunnan Freeze-Dried Lemon on Thailand’s Shopee"),
              p: bi("围绕消费者、竞品、定位、内容与直播方案，模拟云南农产品进入泰国电商市场。", "A simulated market entry covering consumers, competitors, positioning, content, and live-streaming for a Yunnan product.")
            },
            {
              coverClass: "project-cover--flower", number: "03", mark: "FLOWER<br>VALUE",
              meta: bi("云南 · 农文旅", "Yunnan · Agri-tourism"),
              tags: [bi("鲜切花", "Cut flowers"), bi("产业链", "Value chains")],
              href: "projects.html#flower",
              h3: bi("云南鲜切花产业链与农文旅融合调研", "Yunnan’s Cut-Flower Value Chain and Agri-Tourism"),
              p: bi("走访花卉基地与市场，梳理产业链参与者，并思考农业、文化与旅游怎样产生真正的连接。", "Visiting flower bases and markets to map value-chain actors and examine meaningful links across agriculture, culture, and tourism.")
            }
          ],
          strip: {
            text: bi("首页精选的三个项目已整理成完整案例，项目页还收录更多记录。", "Three featured projects are documented as full case notes, with more collected on the Projects page."),
            button: bi("查看全部项目", "View all projects")
          }
        },
        notesSection: {
          kicker: bi("最近整理", "In the notebook"),
          h2: bi("项目之外的笔记", "Notes beyond projects"),
          cards: [
            {
              index: "01",
              h3: bi("工具与工作流", "Tools and workflow"),
              p: bi("记录 EViews、Excel、Python、写作与资料整理中真正省时间的方法。", "Notes on EViews, Excel, Python, writing, and research workflows that genuinely save time."),
              status: bi("持续整理", "Ongoing")
            },
            {
              index: "02",
              h3: bi("阅读与思考", "Reading and ideas"),
              p: bi("保存阅读后仍然留下来的问题，而不只是书的摘要。", "Keeping the questions that remain after reading, not only summaries of books."),
              status: bi("持续整理", "Ongoing")
            },
            {
              index: "03",
              h3: bi("研究方法", "Research methods"),
              p: bi("写下调研设计、数据清理、访谈和分析过程中被最终报告省略的步骤。", "Documenting the survey design, data cleaning, interviews, and analysis steps usually removed from final reports."),
              status: bi("持续整理", "Ongoing")
            }
          ],
          strip: {
            text: bi("笔记会按主题逐步加入，不堆砌虚构内容。", "Notes will be added by theme over time, without invented content."),
            button: bi("进入 Notes", "Visit Notes")
          }
        },
        beyondSection: {
          kicker: bi("研究与生活之间", "Beyond the main question"),
          h2: bi("摄影、阅读与日常观察", "Photography, reading, and ordinary observations"),
          p: bi("我喜欢记录那些不会马上变成结论的东西。它们帮助我保留好奇心，也提醒我，一个人并不只由项目和经历组成。", "I like recording things that do not immediately become conclusions. They keep my curiosity alive and remind me that a person is more than projects and experience."),
          small: [
            { h3: bi("照片", "Photography"), p: bi("市场、街道、田野、花和每次抬头时看见的天空。", "Markets, streets, fields, flowers, and the sky I notice along the way.") },
            { h3: bi("阅读", "Reading"), p: bi("书、文章、播客和那些值得重新想一遍的句子。", "Books, articles, podcasts, and sentences worth thinking through again.") }
          ],
          button: bi("进入生活与兴趣", "Explore Beyond")
        }
      },

      /* ---------------- 项目 ---------------- */
      projects: {
        titleZh: "项目 | 赵喆彦",
        titleEn: "Projects | Zheyan Zhao",
        description: "赵喆彦的项目记录：RCEP 咖啡、跨境电商、鲜切花、餐饮与零售供应链，附报告、图表与宣传片。",
        h1: bi("项目", "Projects"),
        lead: bi(
          "我把项目当作理解真实系统的过程。这里记录问题、角色、方法、限制和阶段性结果。已整理的报告 PDF、图表和宣传片可直接从对应项目下方打开，其余材料会继续补齐。",
          "I treat projects as a way to understand real systems. These notes record the question, my role, methods, constraints, and current outcome. Organised report PDFs, figures, and videos can be opened under each project; more material will be added over time."
        ),
        entries: [
          {
            id: "rcep", number: "01",
            kicker: bi("区域经贸", "Regional trade"),
            title: bi("RCEP 框架下云南咖啡产业经贸合作分析", "Yunnan’s Coffee Industry under RCEP"),
            tags: [bi("独立研究", "Independent study"), "RCEP", bi("全球价值链", "Global value chains")],
            blocks: [
              {
                h3: bi("研究问题", "Research question"),
                p: bi("RCEP 为区域贸易提供了新的制度环境。云南咖啡产业怎样理解这些规则，并在区域市场中找到更稳定的合作空间？", "RCEP creates a new institutional environment for regional trade. How can Yunnan’s coffee industry understand these rules and build more stable cooperation in regional markets?")
              },
              {
                h3: bi("分析路径", "Approach"),
                p: bi("围绕 RCEP 规则、云南咖啡种植与进出口数据、区域市场需求整理资料，从贸易便利化、产业链位置、标准与品牌等角度展开分析。", "Bringing together RCEP rules, planting and trade data, and regional demand, then examining trade facilitation, value-chain position, standards, and branding.")
              }
            ],
            aside: {
              h3: bi("我的职责", "My role"),
              p: bi("独立完成研究设计、政策与产业资料整理、分析框架和英文报告。", "Independently completed the research design, policy and industry review, analytical framework, and English report."),
              status: bi("2025.09 — 2026.06 · 完成报告", "Sep 2025 — Jun 2026 · Report completed")
            },
            evidenceHeading: bi("报告与图表", "Report and figures"),
            gallery: [
              { src: "assets/media/rcep/fig1-rcep-export-trend.png", alt: bi("云南咖啡 RCEP 出口趋势图", "Yunnan coffee export trend under RCEP"), caption: bi("图 1 · RCEP 出口趋势", "Fig. 1 · RCEP export trend") },
              { src: "assets/media/rcep/fig2-output-value-trend.png", alt: bi("云南咖啡产值趋势图", "Yunnan coffee output value trend"), caption: bi("图 2 · 产值趋势", "Fig. 2 · Output value trend") },
              { src: "assets/media/rcep/fig3-rcep-import-trend.png", alt: bi("云南咖啡 RCEP 进口趋势图", "Yunnan coffee import trend under RCEP"), caption: bi("图 3 · RCEP 进口趋势", "Fig. 3 · RCEP import trend") }
            ],
            attachments: [
              { href: "assets/media/rcep/report-rcep-yunnan-coffee.pdf", label: bi("完整报告", "Full report"), kind: "PDF" }
            ]
          },
          {
            id: "lemon", number: "02",
            kicker: bi("跨境电商", "Cross-border e-commerce"),
            title: bi("云南冻干柠檬片泰国 Shopee 跨境出海模拟", "Yunnan Freeze-Dried Lemon on Thailand’s Shopee"),
            tags: ["Shopee", bi("市场进入", "Market entry"), bi("内容运营", "Content operations")],
            blocks: [
              {
                h3: bi("项目问题", "Project question"),
                p: bi("云南农产品进入海外电商市场时，怎样理解目标消费者、竞品、平台规则和内容运营，并形成一套可讨论的市场进入方案？", "How should a Yunnan agricultural product approach overseas e-commerce consumers, competitors, platform rules, and content operations?")
              },
              {
                h3: bi("项目过程", "Process"),
                p: bi("调研泰国饮品消费与 Shopee 生态，完成产品定位、竞品比较、泰站运营、宣传海报、商品详情图、OBS 直播与本土内容方案，并以模拟项目形式呈现。", "Researched Thailand’s beverage market and Shopee ecosystem, then developed positioning, competitor comparison, operations, posters, product visuals, OBS live streaming, and local content as a simulation.")
              }
            ],
            aside: {
              h3: bi("我的贡献", "My contribution"),
              p: bi("市场与平台调研、选品逻辑、竞品分析、运营方案和内容素材。", "Market and platform research, product logic, competitor analysis, operations, and content assets."),
              status: bi("2026.03 — 2026.05 · 小组模拟", "Mar — May 2026 · Group simulation")
            },
            evidenceHeading: bi("宣传片与战略报告", "Promo video and strategy report"),
            video: {
              src: "assets/media/lemon/promo-41s-720p.mp4",
              poster: "assets/media/lemon/promo-cover.jpg",
              caption: bi("项目宣传片（41 秒 · 720p）", "Project promo video (41s · 720p)")
            },
            attachments: [
              { href: "assets/media/lemon/strategy-report-thailand-shopee.pdf", label: bi("出海泰国市场战略报告", "Thailand market entry strategy"), kind: "PDF" }
            ]
          },
          {
            id: "flower", number: "03",
            kicker: bi("产业链", "Value chains"),
            title: bi("云南鲜切花产业链与农文旅融合调研", "Yunnan’s Cut-Flower Value Chain and Agri-Tourism"),
            tags: [bi("小组负责人", "Group lead"), bi("实地调研", "Fieldwork"), bi("农文旅", "Agri-tourism")],
            blocks: [
              {
                h3: bi("研究问题", "Research question"),
                p: bi("云南鲜切花连接种植者、市场、物流与消费者。农业、文化与旅游之间，哪些连接能创造真正的价值，而不只是增加活动？", "Yunnan’s cut-flower industry connects growers, markets, logistics, and consumers. Where can agriculture, culture, and tourism create real value rather than simply adding activities?")
              },
              {
                h3: bi("项目过程", "Process"),
                p: bi("走访昆明晋宁花卉基地、斗南花卉市场和海晏古村，使用微笑曲线、产业集群和 HECTTEAS 模型梳理产业链与农文旅融合问题。", "Visited flower bases in Jinning, the Dounan flower market, and Haiyan village, using the smile curve, industrial clusters, and HECTTEAS to examine the value chain.")
              }
            ],
            aside: {
              h3: bi("我的职责", "My role"),
              p: bi("确定研究方向、协调小组、整合材料、分析问题并完成报告。", "Set the research direction, coordinated the group, synthesised material, analysed issues, and completed the report."),
              status: bi("2025.11 — 2025.12 · 完成", "Nov — Dec 2025 · Completed")
            },
            evidenceHeading: bi("小组汇报与调研图表", "Presentation and fieldwork figures"),
            gallery: [
              { src: "assets/media/flower/fig1-smile-curve.png", alt: bi("微笑曲线示意图", "Smile curve diagram"), caption: bi("图 1 · 微笑曲线", "Fig. 1 · Smile curve") },
              { src: "assets/media/flower/fig2-dounan-system.png", alt: bi("斗南花卉市场系统图", "Dounan flower market system diagram"), caption: bi("图 2 · 斗南系统", "Fig. 2 · Dounan system") },
              { src: "assets/media/flower/fig3-dounan-system.png", alt: bi("斗南花卉市场系统图（续）", "Dounan flower market system diagram (cont.)"), caption: bi("图 3 · 斗南系统", "Fig. 3 · Dounan system") },
              { src: "assets/media/flower/fig4-hectteas.png", alt: bi("HECTTEAS 模型图", "HECTTEAS model diagram"), caption: bi("图 4 · HECTTEAS", "Fig. 4 · HECTTEAS") },
              { src: "assets/media/flower/fig5-fieldwork-map.png", alt: bi("调研路线地图", "Fieldwork route map"), caption: bi("图 5 · 调研地图", "Fig. 5 · Fieldwork map") },
              { src: "assets/media/flower/fig6-dounan-pie.png", alt: bi("斗南市场占比饼图", "Dounan market share pie chart"), caption: bi("图 6 · 斗南饼图", "Fig. 6 · Dounan pie chart") },
              { src: "assets/media/flower/fig7-indicator-bars.png", alt: bi("指标柱状图", "Indicator bar chart"), caption: bi("图 7 · 指标柱状图", "Fig. 7 · Indicator bars") }
            ],
            attachments: [
              { href: "assets/media/flower/group-presentation.pdf", label: bi("第三小组汇报", "Group 3 presentation"), kind: "PDF" }
            ]
          },
          {
            id: "restaurant", number: "04",
            kicker: bi("餐饮供应链", "Food-service supply chains"),
            title: bi("余蛮子宣威餐厅物流与供应链调研", "Logistics and Supply Chain at Yumanzi Xuanwei Restaurant"),
            tags: [bi("小组负责人", "Group lead"), bi("门店调研", "Store research"), bi("需求预测", "Demand forecasting")],
            blocks: [
              {
                h3: bi("研究问题", "Research question"),
                p: bi("一家地方连锁餐厅怎样组织上游采购、中央厨房加工与冷链、门店前厅后厨与外卖？疫情冲击之后，哪些做法能让供应链更有韧性？", "How does a local restaurant chain organise upstream sourcing, central-kitchen processing and cold chain, and front- and back-of-house operations? Which practices make its supply chain more resilient after a pandemic shock?")
              },
              {
                h3: bi("项目过程", "Process"),
                p: bi("以余蛮子宣威小炒肉小康大道店为对象（48 张桌、399 个座位、日均 500–600 位顾客、日营收约 2.8–3.5 万元），走访门店并访谈店长，把供应链拆成上游年度供应合同、中游中央厨房与冷链运输、下游门店与外卖三层；再用 52 周模拟营收数据比较加权移动平均与指数平滑两种需求预测方法，讨论库存调控、数字化备货与菜单调整。", "Studied the Yumanzi Xuanwei Stir-fried Pork restaurant on Xiaokang Dadao (48 tables, 399 seats, 500–600 daily customers, roughly RMB 28,000–35,000 daily revenue). Visited the store and interviewed the manager, mapped the supply chain into upstream annual supply contracts, midstream central-kitchen processing and cold-chain transport, and downstream store and delivery operations, then compared weighted moving average with exponential smoothing on simulated 52-week revenue data.")
              }
            ],
            aside: {
              h3: bi("我的职责", "My role"),
              p: bi("调研协调、访谈提纲与实地观察、资料整合、需求预测分析和英文报告写作。", "Research coordination, interview design and observation, synthesis, demand-forecasting analysis, and English report writing."),
              status: bi("2025.10 — 2025.12 · COMM 293 · 完成", "Oct — Dec 2025 · COMM 293 · Completed")
            },
            evidenceHeading: bi("调研报告", "Survey report"),
            attachments: [
              { href: "assets/media/restaurant/report-yumanzi-supply-chain.pdf", label: bi("余蛮子宣威餐厅物流与供应链调研报告（英文，13 页）", "Survey and Analysis on the Logistics and Supply Chain of Yumanzi Xuanwei Restaurant (EN, 13 pp.)"), kind: "PDF" }
            ]
          },
          {
            id: "walmart", number: "05",
            kicker: bi("零售供应链", "Retail supply chains"),
            title: bi("沃尔玛中国（昆明）生鲜供应链战略评估", "Walmart China (Kunming) Fresh-Food Supply Chain"),
            tags: ["COMM 292", bi("波特五力", "Porter's five forces"), bi("延迟策略", "Postponement")],
            blocks: [
              {
                h3: bi("研究问题", "Research question"),
                p: bi("在昆明这样已趋饱和、价格敏感的生鲜零售市场里，外资连锁超市依靠规模与集中采购建立的供应链策略是否仍然适用？除成本效率之外，还能靠什么维持响应能力？", "In a saturated, price-sensitive fresh-food retail market like Kunming, does a foreign hypermarket chain's scale- and central-procurement-based supply chain strategy still hold? Beyond cost efficiency, what can sustain responsiveness?")
              },
              {
                h3: bi("分析路径", "Approach"),
                p: bi("以沃尔玛昆明大卖场与山姆会员店为对象，判定生鲜产品组合处于产品生命周期成熟期；用波特五力评估竞争环境（现有竞争 8/10、买方议价 8/10，沃尔玛份额 18%、永辉 15%）；对照 Pagh 与 Cooper 的投机／延迟模型，指出当前偏物流投机、集中采购，建议转向含区域加工能力的制造延迟；并绘制供应链地图，提出区域生鲜加工中心、增强溯源、动态库存分配与本地农业合作社联盟四项建议。", "Examined Walmart Kunming hypermarkets and Sam's Club, placed the fresh-food portfolio in the maturity stage of the product life cycle, and applied Porter's five forces (rivalry 8/10, buyer power 8/10; Walmart 18% share vs Yonghui 15%). Using Pagh and Cooper's speculation/postponement model, the report identifies a logistics-speculation strategy and recommends manufacturing postponement with regional processing, supported by a supply chain map and four recommendations: a regional fresh-food processing hub, enhanced traceability, dynamic inventory allocation, and alliances with local agricultural cooperatives.")
              }
            ],
            aside: {
              h3: bi("我的职责", "My role"),
              p: bi("小组商业报告：行业与竞争分析、供应链策略评估、供应链地图与英文报告写作。", "Group business report: industry and competitive analysis, supply-chain strategy assessment, supply chain map, and English report writing."),
              status: bi("2025.10 — 2025.12 · COMM 292 · 完成", "Oct — Dec 2025 · COMM 292 · Completed")
            },
            evidenceHeading: bi("商业报告与供应链地图", "Business report and supply chain map"),
            attachments: [
              { href: "assets/media/walmart/report-walmart-kunming-fresh-food.pdf", label: bi("沃尔玛中国（昆明）生鲜供应链商业报告（28 页）", "Business report on Walmart China (Kunming) fresh-food supply chain (28 pp.)"), kind: "PDF" },
              { href: "assets/media/walmart/supply-chain-map-zh.pdf", label: bi("沃尔玛中文供应链地图", "Walmart supply chain map (Chinese)"), kind: "PDF" }
            ]
          }
        ],
        emptyNote: bi(
          "更多项目的照片、报告 PDF、文章和外部链接会在之后逐步补齐。已收录的证据材料可直接从对应项目下方打开。",
          "Photos, report PDFs, articles, and external links for other projects will be added over time. Evidence already collected can be opened directly under each project."
        )
      },

      /* ---------------- 笔记 ---------------- */
      notes: {
        titleZh: "笔记 | 赵喆彦",
        titleEn: "Notes | Zheyan Zhao",
        description: "赵喆彦的学习笔记：工具、阅读、研究方法与项目之外的思考。",
        h1: bi("笔记", "Notes"),
        lead: bi(
          "这里记录项目之外的学习：工具怎样使用、文章留下了什么问题、研究过程有哪些容易被省略的步骤。笔记不追求完整，只保留值得再次打开的部分。",
          "This is where I keep learning that happens outside projects: how tools work, what questions remain after reading, and the research steps usually left out of final reports. These notes do not need to be complete; they only need to remain worth returning to."
        ),
        categories: [
          {
            index: "01",
            kicker: bi("工具与工作流", "Tools and workflow"),
            h2: bi("把复杂任务拆成可重复的步骤", "Turning complex tasks into repeatable steps"),
            p: bi("EViews、Excel、Python、写作和资料整理中使用过的方法，包括哪些步骤真正有效，哪些地方容易出错。", "Methods I use in EViews, Excel, Python, writing, and research organisation, including what works and where mistakes tend to happen.")
          },
          {
            index: "02",
            kicker: bi("阅读与思考", "Reading and ideas"),
            h2: bi("读完以后还留下来的问题", "Questions that remain after reading"),
            p: bi("书、论文、文章和播客带来的启发，以及它们怎样改变我对农业、商业和自我学习的理解。", "Ideas from books, papers, articles, and podcasts, and how they change how I understand agriculture, business, and learning.")
          },
          {
            index: "03",
            kicker: bi("研究方法", "Research methods"),
            h2: bi("最终报告里通常看不到的部分", "The parts usually missing from the final report"),
            p: bi("问卷设计、访谈、数据清理、模型选择、结果核对和失败尝试。过程本身也是知识。", "Survey design, interviews, data cleaning, model choice, verification, and failed attempts. The process is knowledge too.")
          },
          {
            index: "04",
            kicker: bi("学习记录", "Learning logs"),
            h2: bi("我在学会什么，以及还没学会什么", "What I am learning, and what I have not learned yet"),
            p: bi("关于课程、语言、软件、写作和研究选择的阶段性记录，包括不确定和改变方向的时候。", "Periodic notes on courses, language, software, writing, and research choices, including uncertainty and changing direction.")
          }
        ],
        resources: {
          kicker: bi("写作与排版素材", "Writing and typesetting material"),
          h2: bi("可下载文件", "Downloadable files"),
          items: [
            {
              href: "assets/media/notes/cv-latex-source.txt",
              label: bi("LaTeX 简历源码", "LaTeX CV source"),
              meta: bi("TXT · 含成绩信息，可直接下载", "TXT · Includes academic grades")
            }
          ]
        },
        emptyNote: bi(
          "第一批笔记正在整理。这里不会用虚构文章填满页面，内容准备好后会按主题逐步发布。",
          "The first notes are being organised. I will not fill this page with invented articles; notes will be published by theme when they are ready."
        )
      },

      /* ---------------- 课程 ---------------- */
      courses: {
        titleZh: "中文课程 | 赵喆彦",
        titleEn: "Chinese Courses | Zheyan Zhao",
        description: "面向外国学习者的中文课程，包含图文、视频、练习和资源。",
        h1: bi("中文课程", "Chinese Courses"),
        lead: bi(
          "面向外国学习者的中文学习空间。课程会从真实交流出发，逐步加入图文、视频、语音、练习和可下载的学习材料。",
          "A Chinese-learning space for international learners. Lessons will begin with real communication and gradually include text, video, audio, practice, and downloadable materials."
        ),
        feature: {
          posterText: bi("从第一句话开始，学会真正使用中文。", "Start with your first sentence. Learn to use Chinese in real life."),
          kicker: bi("课程方向", "Course direction"),
          h2: bi("清楚、耐听、能马上练习", "Clear, patient, and immediately practical"),
          p: bi("每节课会围绕一个真实场景，先理解表达，再练习发音和用法，最后获得可以反复使用的短句、词汇和小任务。我也希望课程保留学习过程中常见的困难和替代说法。", "Each lesson will focus on a real situation: understand the expression, practise pronunciation and use, then leave with reusable phrases, vocabulary, and a small task. I also want to keep the difficulties and alternative expressions that learners commonly meet."),
          courseList: [
            {
              index: "01",
              h3: bi("发音与声调", "Pronunciation and tones"),
              p: bi("从容易混淆的音、声调与节奏开始，建立可以继续扩展的发音基础。", "Starting with commonly confused sounds, tones, and rhythm to build a foundation for further speaking.")
            },
            {
              index: "02",
              h3: bi("日常中文", "Everyday Chinese"),
              p: bi("问候、购物、点餐、出行、自我介绍，以及日常沟通中的自然表达。", "Greetings, shopping, ordering food, travel, introductions, and natural everyday communication.")
            },
            {
              index: "03",
              h3: bi("学习与工作中文", "Chinese for study and work"),
              p: bi("课堂表达、电子邮件、会议、合作沟通，以及与中国同学和同事交流的方式。", "Classroom language, email, meetings, collaboration, and communicating with Chinese classmates and colleagues.")
            }
          ]
        },
        howSection: {
          kicker: bi("课程会怎样呈现", "How lessons will work"),
          h2: bi("看、读、练、带走", "Watch, read, practise, keep"),
          cards: [
            {
              index: "01",
              h3: bi("图文与视频", "Text and video"),
              p: bi("用短说明和视频展示真实语境，不把中文拆成孤立词汇。", "Short explanations and video show Chinese in real contexts rather than as isolated vocabulary.")
            },
            {
              index: "02",
              h3: bi("语音与练习", "Audio and practice"),
              p: bi("听到语速、重复和停顿，并配合跟读、替换和情境练习。", "Listening for pace, repetition, and pauses, followed by shadowing, substitution, and situation practice.")
            },
            {
              index: "03",
              h3: bi("可下载材料", "Downloadable resources"),
              p: bi("逐步提供词汇表、对话 PDF、练习纸和延伸阅读。", "Vocabulary lists, dialogue PDFs, worksheets, and further reading will be added over time.")
            }
          ]
        },
        emptyNote: bi(
          "第一批课程正在准备。如果你希望从某个具体场景开始，例如校园生活、日常购物或商务中文，可以发邮件告诉我。",
          "The first lessons are being prepared. If you would like to begin with a specific situation such as campus life, shopping, or business Chinese, email me and let me know."
        ),
        cta: {
          href: EMAIL,
          icon: "mail",
          label: bi("告诉我你想学什么", "Tell me what you want to learn")
        }
      },

      /* ---------------- 生活与兴趣 ---------------- */
      beyond: {
        titleZh: "生活与兴趣 | 赵喆彦",
        titleEn: "Beyond | Zheyan Zhao",
        description: "赵喆彦的摄影、阅读、日常观察和兴趣记录。",
        h1: bi("生活与兴趣", "Beyond"),
        lead: bi(
          "这里放研究之外的部分。它们不一定有用，也不一定形成完整文章，但能解释我为什么保持好奇。",
          "This is the part outside research. It does not always need to be useful or become a finished article, but it explains why I stay curious."
        ),
        feature: {
          kicker: bi("01 · 摄影", "01 · Photography"),
          h2: bi("先看见，再解释", "Notice first, explain later"),
          p: bi("市场、街道、田野、花和天空。照片会逐步整理成主题，而不是一次把所有图片都上传。", "Markets, streets, fields, flowers, and the sky. Photographs will be organised into themes over time rather than uploaded all at once.")
        },
        small: [
          {
            kicker: bi("02 · 阅读", "02 · Reading"),
            h3: bi("书之外留下的问题", "Questions left after the book"),
            p: bi("我会在这里记录书、文章和播客怎样改变了一个想法，也会保留读不懂和不同意的地方。", "Here I will note how books, articles, and podcasts changed an idea, and keep the places I did not understand or agree with.")
          },
          {
            kicker: bi("03 · 日常", "03 · Everyday observations"),
            h3: bi("生活里的细小观察", "Small observations from life"),
            p: bi("一次散步、一顿饭、一段对话，或者一个暂时还没有答案的问题。", "A walk, a meal, a conversation, or a question that does not have an answer yet.")
          },
          {
            kicker: bi("04 · 教学", "04 · Teaching"),
            h3: bi("和别人一起学习", "Learning with other people"),
            p: bi("中文课程会独立放在 Courses 里。这里只保留教学过程中的观察、问题和有趣对话。", "Chinese lessons live in Courses. This page keeps observations, questions, and interesting conversations that come from teaching.")
          }
        ],
        photoSection: {
          kicker: bi("摄影选集", "Photo selection"),
          h2: bi("在路上拍下的五帧", "Five frames from the road"),
          intro: bi("山地、城镇、村落与展陈。以下照片作为摄影栏目的第一批存放，之后会继续按主题整理。", "Mountains, towns, villages, and exhibitions. These are the first five photographs collected here; more will be organised by theme over time."),
          photos: [
            { src: "assets/media/photography/photo-01-mountain.jpg", alt: bi("山地风景", "Mountain landscape"), caption: bi("01 · 山地风景", "01 · Mountain landscape") },
            { src: "assets/media/photography/photo-02-town-view.jpg", alt: bi("城镇远眺", "Town view from above"), caption: bi("02 · 城镇远眺", "02 · Town view from above") },
            { src: "assets/media/photography/photo-03-ridges.jpg", alt: bi("山峦", "Layered ridges"), caption: bi("03 · 山峦", "03 · Layered ridges") },
            { src: "assets/media/photography/photo-04-old-village.jpg", alt: bi("老村落", "Old village"), caption: bi("04 · 老村落", "04 · Old village") },
            { src: "assets/media/photography/photo-05-exhibition.jpg", alt: bi("室内展陈", "Indoor exhibition"), caption: bi("05 · 室内展陈", "05 · Indoor exhibition") }
          ]
        },
        closing: {
          kicker: bi("一处持续生长的地方", "Allowed to keep growing"),
          h2: bi("不把生活整理成简历", "Life does not need to become a résumé"),
          emptyNote: bi(
            "照片和个人写作会慢慢加入。这里不需要为了完整而制造内容。",
            "Photographs and personal writing will be added gradually. This page does not need invented content in order to feel complete."
          )
        }
      }
    }
  };
})();
