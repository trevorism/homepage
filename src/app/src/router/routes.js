import Splash from '../components/Splash.vue'
import Logout from "../components/Logout.vue";
import Account from "../components/Account.vue";
import ChangePassword from "../components/ChangePassword.vue";
import Register from "../components/Register.vue";
import Apps from "../components/Apps.vue";
import Pricing from "../components/Pricing.vue";
import WorkWithUs from "../components/WorkWithUs.vue";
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
import { articles } from '../articles.js'

const articleComponents = { production: Production, prototype: Prototype, improvement: Improvement, trends: Trends }

const articleRoutes = articles.map((article) => ({
    path: article.path,
    name: article.name,
    component: articleComponents[article.name],
    meta: {
        title: `${article.title} | Trevorism`,
        description: article.description,
        schemaType: 'Article',
        headline: article.title
    }
}))

const docRoutes = docs.map((doc) => ({
    path: doc.path,
    name: doc.slug === 'index' ? 'docs' : `docs-${doc.slug}`,
    component: DocsPage,
    props: { doc },
    meta: {
        title: doc.metaTitle ?? `${doc.title} | Trevorism Docs`,
        description: doc.description,
        updated: doc.updated,
        schemaType: 'TechArticle',
        headline: doc.title,
        markdownPath: doc.markdownPath
    }
}))

export const pageRoutes = [
    {
        path: '/',
        name: 'Splash',
        component: Splash,
        meta: {
            title: 'Trevorism | A reference microservice platform, live since 2017',
            description: 'A live reference microservice platform with pluggable enterprise functionality for small businesses and creators. In production since 2017.'
        }
    },
    ...docRoutes,
    {
        path: '/pricing',
        name: 'Pricing',
        component: Pricing,
        meta: {
            title: 'Pricing | Trevorism',
            description: 'Reading the platform and its source is free. A tenant of your own on the live platform is $10 a month. Custom work is quoted.'
        }
    },
    {
        path: '/about',
        name: 'About',
        component: About,
        meta: {
            title: 'About Trevorism | Trevorism',
            description: 'Trevorism LLC builds and operates Trevorism, a reference microservice platform in production since 2017, with all of its source on GitHub.'
        }
    },
    {
        path: '/work-with-us',
        name: 'WorkWithUs',
        component: WorkWithUs,
        meta: {
            title: 'Work with us | Trevorism',
            description: 'Want software built on the Trevorism platform? Tell us what it should do and we will reply by email.'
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
            title: 'Apps built on Trevorism | Trevorism',
            description: 'Apps running on Trevorism, from goal tracking and timelines to image sharing, and the dashboards that watch the platform.'
        }
    },
    ...articleRoutes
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
    { path: '/work-with-me', redirect: '/work-with-us' },
    { path: '/contact', redirect: '/work-with-us' },
    { path: '/assessment', redirect: '/work-with-us' },
    { path: '/services', redirect: '/pricing' },
    { path: '/no-lock-in', redirect: '/docs' },
    { path: '/ai', redirect: '/docs' },
    { path: '/docs/concepts', redirect: '/docs/auth' }
]

export const notFoundRoute = {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: { title: 'Not Found | Trevorism' }
}

export const routes = [...pageRoutes, ...appRoutes, ...redirectRoutes, notFoundRoute]
