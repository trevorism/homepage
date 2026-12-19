import Splash from '../components/Splash.vue'
import Logout from "../components/Logout.vue";
import Account from "../components/Account.vue";
import ChangePassword from "../components/ChangePassword.vue";
import Register from "../components/Register.vue";
import Apps from "../components/Apps.vue";
import Pricing from "../components/Pricing.vue";
import WorkWithMe from "../components/WorkWithMe.vue";
import Sponsor from "../components/Sponsor.vue";
import About from "../components/About.vue";
import DocsPage from "../components/DocsPage.vue";
import Prototype from "../components/articles/Prototype.vue";
import Trends from "../components/articles/Trends.vue";
import Production from "../components/articles/Production.vue";
import Improvement from "../components/articles/Improvement.vue";
import Tenant from "../components/Tenant.vue";
import NotFound from "../components/NotFound.vue";
import { docs } from '../docs.js'

const docRoutes = docs.map((doc) => ({
    path: doc.path,
    name: doc.slug === 'index' ? 'docs' : `docs-${doc.slug}`,
    component: DocsPage,
    props: { doc },
    meta: {
        title: doc.metaTitle ?? `${doc.title} | Trevorism Docs`,
        description: doc.description,
        updated: doc.updated
    }
}))

export const pageRoutes = [
    {
        path: '/',
        name: 'Splash',
        component: Splash,
        meta: {
            title: 'Web APIs for sign-in, roles and tenant data | Trevorism',
            description: 'HTTP APIs for tasks most apps need: sign-in with roles and permissions, a separate tenant for each customer, and JSON storage. Source on GitHub.'
        }
    },
    ...docRoutes,
    {
        path: '/pricing',
        name: 'Pricing',
        component: Pricing,
        meta: {
            title: 'Pricing | Trevorism',
            description: 'A tenant is $10 a month: your own users, roles, app credentials and isolated data. Free accounts are approved by hand. Custom work is quoted.'
        }
    },
    {
        path: '/about',
        name: 'About',
        component: About,
        meta: {
            title: 'About Trevor | Trevorism',
            description: 'Trevor builds and runs the Trevorism platform: small HTTP services for sign-in, tenants and data, with their source on GitHub.'
        }
    },
    {
        path: '/work-with-me',
        name: 'WorkWithMe',
        component: WorkWithMe,
        meta: {
            title: 'Work with me | Trevorism',
            description: 'Want something built on these APIs? Tell me what it should do and I will reply.'
        }
    },
    {
        path: '/sponsor',
        name: 'Sponsor',
        component: Sponsor,
        meta: {
            title: 'Sponsor Trevorism | Trevorism',
            description: 'Help pay for the Trevorism platform with a one-time payment through Stripe.'
        }
    },
    {
        path: '/apps',
        name: 'Apps',
        component: Apps,
        meta: {
            title: 'Apps running on Trevorism | Trevorism',
            description: 'Tools I run on the Trevorism platform, from goal tracking and changelogs to timelines and image sharing.'
        }
    },
    {
        path: '/articles/prototype',
        name: 'prototype',
        component: Prototype,
        meta: {
            title: 'Prototype Driven Development | Trevorism',
            description: 'When a feature needs a complex change or new libraries, coding first, in a specific way, pays off. An introduction to prototype driven development.'
        }
    },
    {
        path: '/articles/trends',
        name: 'trends',
        component: Trends,
        meta: {
            title: 'Technology Trends | Trevorism',
            description: 'Computing power grows exponentially, software gets smaller and more distributed, and machines talk to machines. What that means for the software we build.'
        }
    },
    {
        path: '/articles/production',
        name: 'production',
        component: Production,
        meta: {
            title: 'Productionalized Web Service | Trevorism',
            description: 'What a complete, production-ready web service looks like: HTTPS, automated tests, continuous integration, zero-downtime deploys, monitoring and security.'
        }
    },
    {
        path: '/articles/improvement',
        name: 'improvement',
        component: Improvement,
        meta: {
            title: 'Scientific Improvement | Trevorism',
            description: 'A framework for sustained improvement, borrowed from the scientific method and software engineering, that works for individuals and scales to whole teams.'
        }
    }
]

export const appRoutes = [
    {
        path: '/logout',
        name: 'Logout',
        component: Logout
    },
    {
        path: '/account',
        name: 'Account',
        component: Account,
        meta: { requiresAuth: true }
    },
    {
        path: '/change/:guid?',
        name: 'ChangePassword',
        component: ChangePassword,
        props: true
    },
    {
        path: '/tenant',
        name: 'Tenant',
        component: Tenant,
        meta: { requiresAuth: true }
    },
    {
        path: '/register',
        name: 'Register',
        component: Register
    }
]

export const redirectRoutes = [
    { path: '/contact', redirect: '/work-with-me' },
    { path: '/assessment', redirect: '/work-with-me' },
    { path: '/services', redirect: '/pricing' },
    { path: '/no-lock-in', redirect: '/docs' },
    { path: '/ai', redirect: '/docs' }
]

export const notFoundRoute = {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: { title: 'Not Found | Trevorism' }
}

export const routes = [...pageRoutes, ...appRoutes, ...redirectRoutes, notFoundRoute]
