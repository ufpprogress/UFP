const now = new Date();
const year = now.getFullYear();

const month = now.toLocaleString("fr-FR", { month: "long" });
const formattedMonth = month.charAt(0).toUpperCase() + month.slice(1);

const en = {

    // Title
    header : {
        title: "UNION FOR PROGRESS"  
    },

    // Navigation bar
    navigation: {
    home: "Home",
    about: "About",
    event: "Events",
    events: {
        past: "Past",
        upcoming: "Upcoming"
    },
    contact: "Contact",
    donate: "Donate",
    search: {
        placeholder: "Ask us anything about UFP"
    },
    mode: {
        dark_mode: "Dark mode",
        light_mode: "Light mode"
    }
},

// Home Page

home_page: {
    title: "From Five Friends to a Stronger Community.",
    description: `UFP – Union for Progress is a community united by faith,
                compassion, solidarity, and a shared commitment to humanity.
                What began in 2017 with five friends and just $450 to support a friend has grown
                into a meaningful community built on the belief that no one
                should face life's challenges alone. Through moments of loss,
                hardship, and celebration, we stand together, lifting one
                another and extending a helping hand to those in need. Our
                commitment reaches beyond our own community: supporting
                vulnerable families, advancing humanitarian initiatives,
                investing in community development, and helping transform lives
                through projects such as access to clean water.`,
    member_login: "Member Login",
    join_us: "Join Us",
    image_descriptions: {
        gambiaWell:"Contruction of a well in a remote village in Gambia. In addition to the well, UFP offered and implemented a storage water tank and a solar panels for off-grid water supply.",
        memberPicture:""
    }, 
    footer: `©${year} UFP. All rights reserved`
}, 

// Login Page

login_page: {
    login: "Login",
    reset_password: "Reset Password",
    email_placeholder: "Enter your email",
    password_placeholder: "Enter your password"

},

// Password RESETTING PAGE
password_reset : {
    reset_link: "Submit",
    email_placeholder: "Enter your email",
    set_message: "If an account exists for that email, a password reset link has been sent.",

},

// About Page
about_page : {
the_story: "The Story",
who_we_are: "Who We Are",
what_we_do: "What We Do",
our_mission: "Our Mission",
},

// About Page Content

about_page_content : {
    the_story: {
        title: `Five Friends. One Tragedy. One Purpose`,
        section_1: `UFP – Union for Progress was founded in 2017 from a simple but
                powerful belief: no one should have to face life’s most
                difficult moments alone.`,
        section_2: `Our story began following the tragic loss of a friend in an
                accident in Ohio. Five friends in New York were deeply affected
                by the news, particularly by the thought of the family grieving
                the loss of their loved one. Wanting to help bring him home so
                his mother could see her son one last time, the five friends
                came together and contributed what they could. Within minutes,
                they had raised $450.`,
        section_3: `Although the amount was modest, the meaning behind that
                contribution was immeasurable. It represented compassion,
                friendship, solidarity, and the understanding that when one
                person suffers, the entire community should feel a
                responsibility to help.`,
        section_4: ` That experience inspired an important question: Why should we
                wait for another tragedy before coming together? From that
                question, UFP was born.`,
        section_5: ` What began as an act of kindness among five friends evolved into  
                a collective commitment to support one another, celebrate life’s
                milestones, respond to hardship, and extend a helping hand
                beyond our immediate circle.`,
        section_6: `Since 2017, UFP has grown into a community built around shared
                responsibility and humanitarian service. Through the consistent
                contributions and dedication of its members, we have supported
                families during difficult times, celebrated marriages and new
                births, contributed to religious and community initiatives,
                supported clean-water projects in Africa, and extended
                assistance to people affected by hardship, displacement, and
                other challenging circumstances.`,
        section_7:`Our strength is not measured by the amount of money we raise,
                but by the lives we touch and the difference we make. Today, UFP
                represents something greater than an organization. It represents
                a family, a shared responsibility, and a lasting promise to
                stand together.`,
        section_8: ` We believe that progress begins when people care enough to act.`,
        section_9: `Five friends. One tragedy. $450.`,
        section_10: ` A vision that continues to grow. That is our story. That is our
                foundation. That is UFP.`,

    },

    who_we_are:{
        section_1: `UFP – Union for Progress is a community-driven organization
                founded on the principles of unity, solidarity, compassion, and
                collective responsibility. We are individuals who believe that
                helping others is not simply an act of generosity; it is a
                responsibility we share as members of a wider human family.`,
        section_2:`Our organization brings people together around a common
                commitment which is to support one another, uplift vulnerable
                communities, and contribute to initiatives that improve people’s
                lives. We are a community that celebrates together, grieves
                together, and stands together when challenges arise. Members
                contribute regularly, not because they expect personal rewards,
                but because they believe in the power of collective giving and
                the importance of being there for others.`,
        section_3: `Our work is guided by faith, humanity, and the belief that every
                sincere act of kindness has value. We are more than members. We
                are a family united by purpose.`,

    },

    what_we_do: {
        section_1: `At UFP, our work is centered on strengthening communities,
                supporting families, and responding to humanitarian needs.`,
        section_2: `Our activities are organized around the following areas:`,
        list_1: `Member, Family and Community Support`,
        list_2: `Assistance to families following the loss of a loved one.`,
        list_3: `Support and recognition during marriages.`,
        list_4: `Celebrate the birth of newborn children.`,
        list_5: `Provide assistance during unexpected personal and family
                  hardships.`,
        list_6: `Humanitarian Assistance`,
        list_7: `Provide clean water and community development.`,
        list_8: `Build partnerships with other nonprofit organizations and
                  community institutions to expand our collective impact.`,
        list_9: ` Promote a culture of generosity, accountability, compassion,
                  and shared responsibility.`

    },

    our_mission: {

        section_1: `Our mission is to bring people together through unity, mutual
                support, and humanitarian service, providing assistance to
                individuals and families facing difficult circumstances while
                promoting community development and social well-being.`,
        section_2: `We are committed to making a difference, regardless of how big
                or small the contribution may be. Because we believe that when
                people unite around a common purpose, meaningful change becomes
                possible.`

    },

},

// Event Page
past_event : {
title: "Explore Events, Donations, Gatherings, Conversations, And Moments That Have Brought Our Community Together.",
year_selection: "Select a year to see events"
},

upcoming_event : {
    title: ``
},

// Contact Page

contact_page: {
    title: "Contact Us",
    description: "Feel free to use the form or send us an email",
    other_way_to_contact: "Other Way To Contact Us",
    first_name: "First Name",
    first_name_placeholder: "Enter your first name",
    last_name: "Last Name",
    last_name_placeholder: "Enter your last name",
    email : "Email",
    email_placeholder: "Enter your email address",
    phone: "Phone",
    phone_placeholder: "Enter your phone number",
    message: "Message",
    message_placeholder: "Enter your message",
    submit: "Submit"

},


// Donate Page

donate : {
    title: "Support Our Community",
    option_1: "OPTION 1",
    option_2: "OPTION 2", 
    zelle_title: "Donate with Zelle",
    zelle_description: "Send your contribution to: ",
    qr_code_title: "Scan to Donate",
    qr_code_placeholder: "QR code will be added here",
    qr_code_description: "Scan the QR code with your phone to make a donation",
    thank_you_note: "Thank you for your generosity and for supporting our community."

},

// Active member and board

active_member :{
member_menu : "MEMBER MENU",
menu : {
    payment: "Payments",
    rules: "Rules",
    meeting_and_assistance: "Meetings & Assistance", 
    meeting_summary: "Meeting Summary",
    withdrawal: "Withdrawal",
   membership: "Membership",
    account: "Account"

},
hide_menu : "Hide member menu",
show_menu: "Show member menu",
member_home: "Member Home",
sidebar: {
   navigation_label: "Member navigation",
   profile_label: "Member profile",
   membership_agreement: "Agreement"
}

},



member_payments : {
    title: "Member Records",
    select_year: "Select Year: ",
    payment : "Payments",
    infraction: "Infractions",
    summary: "Summary",
    search : {
            placeholder: "Search by ID or First Name"
        },
    id : "ID",
    first_name: "First Name",
    last_name: "Last Name",

    all_payments: {
        monthly_payment : "Monthly Payment",
        title: "Monthly Payment Tracking",
        
        months_and_total : {
            jan : "Jan",
            fev : "Fev",
            mar : "Mar",
            apr : "Apr",
            may : "May",
            jun: "Jun",
            jul: "Jul",
            aug: "Aug",
            sep: "Sep",
            oct: "Oct",
            nov: "Nov",
            dec: "Dec",
            y_fee: "Yearly Fee",
            total: "Total",
            grand_total: "Grand Total",
            no_member_found: "No members found",    
        }




    },

    all_infractions: {
        infraction: "Infraction",
        title: "Monthly Infraction Tracking",
        infraction_detail : {
                messenger : "MSG",
                late: "Late",
                absence: "Absence" 
            },
            
            total: "Total",
            grand_total: "Grand Total"
        },
    

      all_summary : {
        summary: "Summary",
        title: "Annual Member Summary",
        total_missing_payment: "Missing Payment",
        total_paid: "Total Paid",
        total_infraction: "Total Infraction",
        unpaid_annuel_fee : "Unpaid Annual Fee",
        total_own : "Total Own"

    },



},

// Member rules and regulation

all_rules : {
    topic_1 : "Rules and Regulation",
    topic_2 : "Ruling Schedule",

    rules_and_regulation : {
        title: "Rules & Regulations",
        description: "Select a category to view its rules.",
        title_social : "Social Rules",
        title_regulations: "Regulations",
        back_to_rule: "Back to Rules",
        add_rule: "Add Rule",
        no_social_rule_added_yet : "No social rules have been added yet",
        no_regulation_rule_added_yet : "No social rules have been added yet",
        create_rule : {  
                add_new_rule: "Add New Rule",
                rule_title: "Rule Title",
                rule_placeholder : "Enter rule title",
                description: "Description",
                description_placeholder: "Describe the rule",
                date: "Date Adopted",
                adding_rule: "Add Rule",
                cancelling_rule: "Cancel",
                edit: "Edit",
                delete: "Delete"

            },  
        

    },
    ruling_schedule: {
        title: "Member Groups",
        group: "Group",
        description: "is currently selected for active duty."
    },
},

// Meetings
info : {
    meeting: "Meetings",
    agenda: "Agenda",
    assistance: "Assistance",
    meeting_summary: "Summary"

},
meetings : { 
    title : "Board Meeting Details",
    select_year: "Select Year ",
    month: {
        jan: "January",
        fev: "February",
        mar: "March",
        apr: "April",
        may: "May", 
        jun: "June",
        jul: "July",
        aug: "August",
        sep: "September",
        oct: "October",
        nov: "November",
        dec: "December"
    },

    create_meeting :{
        title: "Meeting",
        description: "No meeting details have been posted for this month.",
        add_meeting: "+ Add Meeting Details",
        meeting_detail : {
            title: "Add Meeting Details",
            date: "Meeting Date",
            time: "Start Time",
            location: "Location",
            topics: "Meeting Details",
            detail: "Meeting detail",
            add_topic: "+ Add Bullet Point",
            save: "Save Meeting",
            cancel: "Cancel",
            edit: "Edit",
            delete: "Delete",
            update: "Update Meeting",
            
        }
    },
    status: {
        loading: "Loading meetings...",
        deleting: "Deleting...",
        load_error_prefix: "Could not load meetings:",
        save_error_prefix: "Could not save meeting:",
        delete_error_prefix: "Could not delete meeting:",
        unexpected_load_error: "An unexpected error occurred while loading meetings.",
        unexpected_save_error: "An unexpected error occurred while saving the meeting.",
        unexpected_delete_error: "An unexpected error occurred while deleting the meeting.",
        confirm_delete: "Are you sure you want to delete this meeting?"
    }



},

// Agenda

agenda: {
    title: "Any topic you want to share?",
    post_agenda: "Share Your Topic",
    create_agenda : {
        title: "Create agenda post",
        agenda_proposol: "Agenda Title",
        agenda_proposol_placeholder: "Enter agenda title",
        description: "Description",
        description_placeholder: "Describe the agenda needed",
        submit: "Submit ",
        cancel: "Cancel",
        edit: "Edit",
        delete: "Delete"
    },
    agenda_suggestion: "Agenda Suggestion",
    no_agenda_posted: "No suggestion shared.",

    edit_agenda: {
        topic: "Edit Agenda Post",
        title: "Agenda Title",
        description: "Description",
        save: "Save Changes",
        cancel: "Cancel"


    }

},

// Assistance 
assistance : {
    title: "Member Assistance",
    description: "View and post assistance requests",
    assistance_post : "Post Your Inquiry",
    create_post: {
        topic: "Create Assistance Post",
        title: "Assistance Title",
        assistance_title_placeholder: "Enter assistance title",
        description: "Description",
        assistance_description_placeholder: "Describe the assistance needed",
        submit: "Submit",
        cancel: "Cancel",
        edit: "Edit",
        delete: "Delete"

    },

    assistance_request: "Assistance Requests",
    no_assistance_posted : "No assistance requests have been posted yet.",
    edit_assistance: {
        topic: "Edit Assistance Post",
        title: "Assistance Title",
        description: "Description",
        save: "Save Changes",
        cancel: "Cancel"


    }
},

// Meeting Summary

meeting_summary: {
    title : "Meeting Summary",
    select_year: "Select Year",
    month: {
        jan: "January",
        fev: "February",
        mar: "March",
        apr: "April",
        may: "May", 
        jun: "June",
        jul: "July",
        aug: "August",
        sep: "September",
        oct: "October",
        nov: "November",
        dec: "December"
    },

    create_summary :{
        title: "Meeting Summary of",
        description: "No summary has been posted for this month.",
        add_meeting: "+ Add Summary",
        summary_detail : {
            title: "Add Meeting Summary",
            description: "Summary Details",
            add_topic: "+ Add Bullet Point",
            save: "Save Summary",
            cancel: "Cancel",
            edit: "Edit"
        }
    },

    edit_summary: {
        title: "Edit Meeting Summary",
        description: "Summary Details",
        remove: "Remove",
        add_topic: "+ Add Bullet Point",
        update: "Update Summary",
        cancel: "Cancel"


    },
    status: {
        loading: "Loading meeting summaries...",
        load_error_prefix: "Could not load meeting summaries:",
        save_error_prefix: "Could not save meeting summary:",
        unexpected_load_error: "An unexpected error occurred while loading meeting summaries.",
        unexpected_save_error: "An unexpected error occurred while saving the meeting summary."
    }
},

// Withdrawal

withdrawal : {
    title: "Withdrawals",
    description: "Add a withdrawal or review the submitted records below",
    date: "Date",
    receiver: "Receiver",
    reason: "Reason",
    amount: "Amount",
    add_withdrawal: "Add withdrawal",

    submitted_withdrawal: {
        title: "Submitted withdrawals",
        year: "Year",
        all_years: "All years",
        placeholder: "All years",
        total_withdrawal: "Withdrawals",
        total_amount: "TOTAL AMOUNT",
        no_withdrawal_submitted: "No withdrawals submitted",
        use_above_form_to_add_withdrawal : "Use the form above to add the first withdrawal.",
        displaying_withdrawal : "Withdrawals will appear here when the board posts them",
        no_withdrawals_found: "No withdrawals found",
        no_withdrawals_found_description: "Choose another year or add a new withdrawal.",
        actions: "Actions",
        edit_withdrawal: "Edit withdrawal",
        delete_withdrawal: "Delete withdrawal",
        delete_confirmation: "Delete the withdrawal for {receiver}?",
        edit: "Edit",
        delete: "Delete",
        save_changes: "Save changes",
        cancel: "Cancel"
        },
        validation: {
            date: "Choose a date.",
            receiver: "Enter a receiver.",
            reason: "Enter a reason.",
            amount: "Enter an amount.",
            amount_must_be_positive: "Amount must be greater than $0."
        },
        status: {
            loading: "Loading withdrawals...",
            saving: "Saving...",
            deleting: "Deleting...",
            load_error_prefix: "Could not load withdrawals:",
            save_error_prefix: "Could not save withdrawal:",
            delete_error_prefix: "Could not delete withdrawal:",
            unexpected_load_error: "An unexpected error occurred while loading withdrawals.",
            unexpected_save_error: "An unexpected error occurred while saving the withdrawal.",
            unexpected_update_error: "An unexpected error occurred while updating the withdrawal.",
            unexpected_delete_error: "An unexpected error occurred while deleting the withdrawal."
        },
        accessibility: {
            totals: "Withdrawal totals",
            records: "Withdrawals",
            edit_for: "Edit withdrawal for {receiver}",
            delete_for: "Delete withdrawal for {receiver}"
        }
},

// Account

account : {
    name: "Name",
    email: "Email",
    member_number: "Member number",
    not_provided: "Not provided",
    sign_out: "Sign out",
    signing_out: "Signing out...",
    sign_out_error_prefix: "Unable to sign out:",
    sign_out_error_unexpected: "An unexpected error occurred while signing out."
}

    
};

export default en;