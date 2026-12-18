
import datetime

now = datetime.datetime.now()
day = now.day
month = now.month
year = now.year
today = f"{month}/{day}/{year}"

print(today)

organization_knowledge = {

    # ==========================================
    # 1. ORGANIZATION HISTORY
    # ==========================================

    "organization_history": [

        {
            "id": "H001",
            "title": "UFP founding year",
            "content": (
                "UFP, which stands for Union for Progress, "
                "was founded in 2017."
            ),
            "source": "UFP Organization Story",
            "category": "Organization History"
        },

        {
            "id": "HOO1-1",
            "title": "UFP total active member",
            "content" : (
                "As of" + " " + today + ", " + "UFP has 31 active members."
            ),

            "source" : "UFP handbook"
        },
         {
            "id": "HOO1-2",
            "title": "UFP current president",
            "content" : (
                "As of" + " " + today + ", " + " Mamadou Pathe (Somasagni) is UFP current president."
            ),

            "source" : "UFP handbook"
        },
         {
            "id": "HOO1-3",
            "title": "UFP headquaters",
            "content" : (
                "UFP headquaters is located in New York City (USA)"
            ),

            "source" : "UFP handbook"
        },
         {
            "id": "HOO1-4",
            "title": "UFP monthly payment",
            "content" : (
                "As of" + " " + today + ", " + "UFP monthly payment is $30."
            ),

            "source" : "UFP handbook"
        },
         {
            "id": "HOO1-5",
            "title": "Requirements for becoming a UFP member",
            "content" : (
                "No currently available"
            ),

            "source" : "UFP handbook"
        },
        {
            "id": "HOO1-6",
            "title": "Meeting info",
            "content" : (
                "UFP meetings are held once a month either in person or online."
            ),

            "source" : "UFP handbook"
        },
        {
            "id": "HOO1-7",
            "title": "How to become a member",
            "content" : (
                "Please contact us through the contact page."
            ),

            "source" : "UFP handbook"
        },
        {
            "id": "HOO1-8",
            "title": "How to make a donation",
            "content" : (
                "A donation can be done through the donation page."
            ),

            "source" : "UFP handbook"
        },
        {
            "id": "H002",
            "title": "The origin of UFP",
            "content": (
                "UFP originated after five friends in New York "
                "learned about the tragic death of a friend in "
                "an accident in Ohio. Deeply affected by the "
                "news and concerned about the grieving family, "
                "they decided to come together to help."
            ),
            "source": "UFP Organization Story",
            "category": "Organization History"
        },

        {
            "id": "H003",
            "title": "The first UFP contribution",
            "content": (
                "Following the tragic loss of their friend, "
                "five friends came together and contributed "
                "what they could to help bring their friend's "
                "body home so his mother could see her son "
                "one last time. Within minutes, they raised "
                "$450."
            ),
            "source": "UFP Organization Story",
            "category": "Organization History"
        },

        {
            "id": "H004",
            "title": "Meaning of the first $450 contribution",
            "content": (
                "The first $450 raised by the five friends "
                "represented compassion, friendship, solidarity, "
                "and collective responsibility. Although the "
                "amount was modest, it demonstrated how people "
                "could come together to support someone "
                "experiencing a difficult moment."
            ),
            "source": "UFP Organization Story",
            "category": "Organization History"
        },

        {
            "id": "H005",
            "title": "The inspiration behind founding UFP",
            "content": (
                "The experience of supporting the family of "
                "their deceased friend inspired the five friends "
                "to ask why people should wait for another "
                "tragedy before coming together to help one "
                "another. This question inspired the creation "
                "of UFP."
            ),
            "source": "UFP Organization Story",
            "category": "Organization History"
        },

        {
            "id": "H006",
            "title": "Evolution of UFP",
            "content": (
                "What began as an act of kindness among five "
                "friends evolved into a community-driven "
                "organization committed to supporting people, "
                "celebrating important life milestones, "
                "responding to hardship, and extending "
                "assistance beyond its immediate membership."
            ),
            "source": "UFP Organization Story",
            "category": "Organization History"
        },

        {
            "id": "H007",
            "title": "UFP growth since 2017",
            "content": (
                "Since its founding in 2017, UFP has grown "
                "into a community built around shared "
                "responsibility and humanitarian service. "
                "Its growth has been supported by the "
                "consistent contributions and dedication "
                "of its members."
            ),
            "source": "UFP Organization Story",
            "category": "Organization History"
        },

        {
            "id": "H008",
            "title": "UFP founding story summary",
            "content": (
                "UFP's founding story is summarized by the "
                "phrase: Five friends, one tragedy, $450, "
                "and a vision that continues to grow. "
                "The organization began with five friends "
                "coming together to help the family of a "
                "deceased friend and developed into a "
                "community committed to humanitarian service."
            ),
            "source": "UFP Organization Story",
            "category": "Organization History"
        }
    ],


    # ==========================================
    # 2. ORGANIZATION IDENTITY
    # ==========================================

    "organization_identity": [

        {
            "id": "I001",
            "title": "Full name of UFP",
            "content": (
                "UFP stands for Union for Progress."
            ),
            "source": "UFP Organization Story",
            "category": "Organization Identity"
        },

        {
            "id": "I002",
            "title": "What is UFP?",
            "content": (
                "UFP - Union for Progress is a community-driven "
                "organization founded on the principles of "
                "unity, solidarity, compassion, and collective "
                "responsibility. It brings people together "
                "around a shared commitment to supporting "
                "one another and uplifting vulnerable communities."
            ),
            "source": "UFP Organization Story",
            "category": "Organization Identity"
        },

        {
            "id": "I003",
            "title": "Core values of UFP",
            "content": (
                "UFP is guided by unity, solidarity, compassion, "
                "collective responsibility, generosity, humanity, "
                "faith, and mutual support."
            ),
            "source": "UFP Organization Story",
            "category": "Organization Identity"
        },

        {
            "id": "I004",
            "title": "UFP belief in collective responsibility",
            "content": (
                "UFP believes that helping others is not simply "
                "an act of generosity but a responsibility "
                "shared by members of a wider human family."
            ),
            "source": "UFP Organization Story",
            "category": "Organization Identity"
        },

        {
            "id": "I005",
            "title": "UFP as a family",
            "content": (
                "UFP considers itself more than an organization "
                "or a group of members. It represents a family "
                "united by purpose, shared responsibility, "
                "and a commitment to standing together."
            ),
            "source": "UFP Organization Story",
            "category": "Organization Identity"
        },

        {
            "id": "I006",
            "title": "UFP culture of mutual support",
            "content": (
                "UFP promotes a culture in which members "
                "celebrate together, grieve together, and "
                "support one another when challenges arise."
            ),
            "source": "UFP Organization Story",
            "category": "Organization Identity"
        },

        {
            "id": "I007",
            "title": "UFP approach to member contributions",
            "content": (
                "UFP members contribute regularly because "
                "they believe in collective giving and the "
                "importance of supporting others. Their "
                "contributions are motivated by service "
                "rather than expectations of personal rewards."
            ),
            "source": "UFP Organization Story",
            "category": "Organization Identity"
        },

        {
            "id": "I008",
            "title": "UFP guiding philosophy",
            "content": (
                "UFP believes that progress begins when "
                "people care enough to act and that every "
                "sincere act of kindness has value."
            ),
            "source": "UFP Organization Story",
            "category": "Organization Identity"
        }
    ],


    # ==========================================
    # 3. MISSION AND OBJECTIVES
    # ==========================================

    "mission_and_objectives": [

        {
            "id": "MS001",
            "title": "Official mission of UFP",
            "content": (
                "The mission of UFP is to bring people together "
                "through unity, mutual support, and humanitarian "
                "service, providing assistance to individuals "
                "and families facing difficult circumstances "
                "while promoting community development and "
                "social well-being."
            ),
            "source": "UFP Organization Story",
            "category": "Mission and Objectives"
        },

        {
            "id": "MS002",
            "title": "Supporting members and their families",
            "content": (
                "One of UFP's objectives is to support members "
                "and their families during significant life "
                "events, emergencies, and difficult circumstances."
            ),
            "source": "UFP Organization Story",
            "category": "Mission and Objectives"
        },

        {
            "id": "MS003",
            "title": "Providing humanitarian assistance",
            "content": (
                "UFP aims to provide humanitarian assistance "
                "to vulnerable individuals and families "
                "experiencing hardship."
            ),
            "source": "UFP Organization Story",
            "category": "Mission and Objectives"
        },

        {
            "id": "MS004",
            "title": "Promoting access to clean drinking water",
            "content": (
                "UFP aims to support access to clean drinking "
                "water through wells and borehole projects."
            ),
            "source": "UFP Organization Story",
            "category": "Mission and Objectives"
        },

        {
            "id": "MS005",
            "title": "Supporting community development initiatives",
            "content": (
                "UFP seeks to contribute to religious, "
                "educational, and community development "
                "initiatives that improve people's lives."
            ),
            "source": "UFP Organization Story",
            "category": "Mission and Objectives"
        },

        {
            "id": "MS006",
            "title": "Assisting communities affected by humanitarian challenges",
            "content": (
                "UFP aims to assist communities affected "
                "by displacement, instability, loss, and "
                "other humanitarian challenges."
            ),
            "source": "UFP Organization Story",
            "category": "Mission and Objectives"
        },

        {
            "id": "MS007",
            "title": "Building nonprofit and community partnerships",
            "content": (
                "UFP seeks to build partnerships with other "
                "nonprofit organizations and community "
                "institutions to expand its collective impact."
            ),
            "source": "UFP Organization Story",
            "category": "Mission and Objectives"
        },

        {
            "id": "MS008",
            "title": "Promoting generosity and accountability",
            "content": (
                "UFP aims to promote a culture of generosity, "
                "accountability, compassion, and shared "
                "responsibility."
            ),
            "source": "UFP Organization Story",
            "category": "Mission and Objectives"
        },

        {
            "id": "MS009",
            "title": "UFP commitment to meaningful change",
            "content": (
                "UFP is committed to making a difference "
                "regardless of the size of individual "
                "contributions. The organization believes "
                "that meaningful change becomes possible "
                "when people unite around a common purpose."
            ),
            "source": "UFP Organization Story",
            "category": "Mission and Objectives"
        }
    ],


    # ==========================================
    # 4. MEMBER, FAMILY AND COMMUNITY SUPPORT
    # ==========================================

    "member_family_community_support": [

        {
            "id": "MC001",
            "title": "UFP member and family support",
            "content": (
                "UFP provides support to its members, their "
                "families, and the wider community during "
                "important life events and challenging "
                "circumstances."
            ),
            "source": "UFP Organization Story",
            "category": "Member and Community Support"
        },

        {
            "id": "MC002",
            "title": "Supporting families after the loss of a loved one",
            "content": (
                "UFP provides assistance to families following "
                "the loss of a loved one, helping them during "
                "difficult periods of grief and hardship."
            ),
            "source": "UFP Organization Story",
            "category": "Member and Community Support"
        },

        {
            "id": "MC003",
            "title": "Supporting marriages",
            "content": (
                "UFP provides support and recognition to "
                "members and their families during marriage "
                "celebrations."
            ),
            "source": "UFP Organization Story",
            "category": "Member and Community Support"
        },

        {
            "id": "MC004",
            "title": "Celebrating newborn children",
            "content": (
                "UFP celebrates the birth of newborn children "
                "and recognizes these important milestones "
                "in the lives of its members and their families."
            ),
            "source": "UFP Organization Story",
            "category": "Member and Community Support"
        },

        {
            "id": "MC005",
            "title": "Assistance during unexpected personal hardships",
            "content": (
                "UFP provides assistance to members and their "
                "families when they experience unexpected "
                "personal or family hardships."
            ),
            "source": "UFP Organization Story",
            "category": "Member and Community Support"
        },

        {
            "id": "MC006",
            "title": "Promoting mutual care among members",
            "content": (
                "UFP encourages a culture of mutual care "
                "and collective responsibility in which "
                "members support one another during both "
                "celebrations and difficult circumstances."
            ),
            "source": "UFP Organization Story",
            "category": "Member and Community Support"
        }
    ],


    # ==========================================
    # 5. HUMANITARIAN ASSISTANCE
    # ==========================================

    "humanitarian_assistance": [

        {
            "id": "HA001",
            "title": "UFP humanitarian assistance",
            "content": (
                "UFP extends its commitment beyond its "
                "membership by supporting individuals and "
                "families experiencing difficult circumstances."
            ),
            "source": "UFP Organization Story",
            "category": "Humanitarian Assistance"
        },

        {
            "id": "HA002",
            "title": "Assisting people affected by poverty",
            "content": (
                "UFP supports humanitarian efforts aimed at "
                "providing assistance to individuals and "
                "families affected by poverty."
            ),
            "source": "UFP Organization Story",
            "category": "Humanitarian Assistance"
        },

        {
            "id": "HA003",
            "title": "Assisting displaced individuals and families",
            "content": (
                "UFP seeks to assist people affected by "
                "displacement and other challenging "
                "circumstances that disrupt their lives."
            ),
            "source": "UFP Organization Story",
            "category": "Humanitarian Assistance"
        },

        {
            "id": "HA004",
            "title": "Supporting people affected by instability",
            "content": (
                "UFP's humanitarian efforts include supporting "
                "individuals and families affected by instability "
                "and difficult living circumstances."
            ),
            "source": "UFP Organization Story",
            "category": "Humanitarian Assistance"
        },

        {
            "id": "HA005",
            "title": "Supporting people who have lost their homes",
            "content": (
                "UFP seeks to provide humanitarian assistance "
                "to people affected by the loss of their homes "
                "and other challenging circumstances."
            ),
            "source": "UFP Organization Story",
            "category": "Humanitarian Assistance"
        },

        {
            "id": "HA006",
            "title": "UFP humanitarian principles",
            "content": (
                "UFP believes that everyone deserves dignity, "
                "compassion, and an opportunity to rebuild "
                "their lives, regardless of the challenges "
                "they face."
            ),
            "source": "UFP Organization Story",
            "category": "Humanitarian Assistance"
        }
    ],


    # ==========================================
    # 6. CLEAN WATER AND COMMUNITY DEVELOPMENT
    # ==========================================

    "clean_water_and_development": [

        {
            "id": "CW001",
            "title": "UFP clean water initiatives",
            "content": (
                "UFP supports initiatives aimed at improving "
                "access to clean drinking water in underserved "
                "communities."
            ),
            "source": "UFP Organization Story",
            "category": "Clean Water and Development"
        },

        {
            "id": "CW002",
            "title": "UFP support for wells and boreholes in Africa",
            "content": (
                "UFP contributes toward clean-water projects "
                "in Africa, including initiatives involving "
                "the construction of wells and boreholes."
            ),
            "source": "UFP Organization Story",
            "category": "Clean Water and Development"
        },

        {
            "id": "CW003",
            "title": "Importance of clean drinking water",
            "content": (
                "UFP recognizes that access to clean drinking "
                "water is essential to human dignity, health, "
                "and community development."
            ),
            "source": "UFP Organization Story",
            "category": "Clean Water and Development"
        },

        {
            "id": "CW004",
            "title": "Impact of clean water projects",
            "content": (
                "UFP believes that helping communities gain "
                "access to clean drinking water is an investment "
                "in their health, future, and overall well-being."
            ),
            "source": "UFP Organization Story",
            "category": "Clean Water and Development"
        }
    ],


    # ==========================================
    # 7. RELIGIOUS SUPPORT AND PARTNERSHIPS
    # ==========================================

    "religious_support_and_partnerships": [

        {
            "id": "RP001",
            "title": "UFP religious and community support",
            "content": (
                "UFP recognizes the important role that "
                "religious institutions and community "
                "initiatives play in supporting individuals, "
                "strengthening relationships, and promoting "
                "positive values."
            ),
            "source": "UFP Organization Story",
            "category": "Religious and Community Support"
        },

        {
            "id": "RP002",
            "title": "UFP contributions to mosques",
            "content": (
                "UFP provides contributions and charitable "
                "support to mosques and other religious "
                "institutions that serve local communities."
            ),
            "source": "UFP Organization Story",
            "category": "Religious and Community Support"
        },

        {
            "id": "RP003",
            "title": "UFP support for community projects",
            "content": (
                "UFP contributes to community projects "
                "that serve the needs of local populations."
            ),
            "source": "UFP Organization Story",
            "category": "Religious and Community Support"
        },

        {
            "id": "RP004",
            "title": "UFP community partnerships",
            "content": (
                "UFP believes that humanitarian work becomes "
                "more effective when organizations collaborate. "
                "It values relationships with nonprofit "
                "organizations, charitable foundations, "
                "community associations, and humanitarian "
                "partners."
            ),
            "source": "UFP Organization Story",
            "category": "Partnerships"
        },

        {
            "id": "RP005",
            "title": "UFP approach to collaboration",
            "content": (
                "UFP does not view other organizations as "
                "competitors but as potential partners in "
                "achieving shared humanitarian goals."
            ),
            "source": "UFP Organization Story",
            "category": "Partnerships"
        },

        {
            "id": "RP006",
            "title": "Benefits of UFP partnerships",
            "content": (
                "UFP believes that building relationships, "
                "sharing resources, and supporting the "
                "initiatives of other organizations can "
                "help reach more people and create a greater "
                "collective humanitarian impact."
            ),
            "source": "UFP Organization Story",
            "category": "Partnerships"
        },

        {
            "id": "RP007",
            "title": "UFP vision for future generations",
            "content": (
                "UFP aims to inspire a generation that "
                "understands the value of giving, standing "
                "together, and serving humanity."
            ),
            "source": "UFP Organization Story",
            "category": "Partnerships and Community Engagement"
        }
    ]
}




