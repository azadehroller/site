// sanity/deskStructure.ts
import type {StructureResolver} from 'sanity/structure'
import {SYSTEM_PAGES, systemPageId} from '../astro-app/src/components/systemPage/options'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {DocumentIcon} from '@sanity/icons/Document'
import {CogIcon} from '@sanity/icons/Cog'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {TagIcon} from '@sanity/icons/Tag'
import {HomeIcon} from '@sanity/icons/Home'
import {RocketIcon} from '@sanity/icons/Rocket'
import {ComposeIcon} from '@sanity/icons/Compose'
import {CreditCardIcon} from '@sanity/icons/CreditCard'
import {BulbOutlineIcon} from '@sanity/icons/BulbOutline'
import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {ComponentIcon} from '@sanity/icons/Component'
import {SparklesIcon} from '@sanity/icons/Sparkles'
import {BlockElementIcon} from '@sanity/icons/BlockElement'
import {CloseCircleIcon} from '@sanity/icons/CloseCircle'
import {UsersIcon} from '@sanity/icons/Users'
import {LinkIcon} from '@sanity/icons/Link'
import {PresentationIcon} from '@sanity/icons/Presentation'
import {EditIcon} from '@sanity/icons/Edit'
import {CommentIcon} from '@sanity/icons/Comment'
import {BookIcon} from '@sanity/icons/Book'
import {BarChartIcon} from '@sanity/icons/BarChart'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {PlayIcon} from '@sanity/icons/Play'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {DocumentVideoIcon} from '@sanity/icons/DocumentVideo'
import {PlugIcon} from '@sanity/icons/Plug'

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      // ==========================================
      // SINGLES - Singleton Pages
      // ==========================================
      S.listItem()
        .title('Singles')
        .icon(DocumentIcon)
        .child(
          S.list()
            .title('Single Pages')
            .items([
              S.listItem()
                .title('Homepage')
                .icon(HomeIcon)
                .child(
                  S.document()
                    .schemaType('homepage')
                    .documentId('homepage')
                ),
              S.listItem()
                .title('Get Started')
                .icon(RocketIcon)
                .child(
                  S.document()
                    .schemaType('getStartedPage')
                    .documentId('getStartedPage')
                ),
              S.listItem()
                .title('Demo')
                .icon(PlayIcon)
                .child(
                  S.document()
                    .schemaType('demoPage')
                    .documentId('demoPage')
                ),
              S.listItem()
                .title('Blog Landing')
                .icon(ComposeIcon)
                .child(
                  S.document()
                    .schemaType('blogLandingPage')
                    .documentId('blogLandingPage')
                ),
              S.listItem()
                .title('Pricing')
                .icon(CreditCardIcon)
                .child(
                  S.document()
                    .schemaType('pricingPage')
                    .documentId('pricingPage')
                ),
              S.listItem()
                .title('Features')
                .icon(SparklesIcon)
                .child(
                  S.document()
                    .schemaType('featuresLandingPage')
                    .documentId('featuresLandingPage')
                ),
              S.listItem()
                .title('Industries')
                .icon(BlockElementIcon)
                .child(
                  S.document()
                    .schemaType('industriesLandingPage')
                    .documentId('industriesLandingPage')
                ),
              S.listItem()
                .title('Partners')
                .icon(LinkIcon)
                .child(
                  S.document()
                    .schemaType('partnersLandingPage')
                    .documentId('partnersLandingPage')
                ),
              S.listItem()
                .title('Competitors')
                .icon(UsersIcon)
                .child(
                  S.document()
                    .schemaType('competitorsLandingPage')
                    .documentId('competitorsLandingPage')
                ),
              S.listItem()
                .title('Test Page')
                .icon(EditIcon)
                .child(
                  S.document()
                    .schemaType('testPage')
                    .documentId('testPage')
                ),
            ])
        ),

      // ==========================================
      // LANDING PAGES - One-part (/page) or two-part (/products/page) addresses
      // ==========================================
      S.listItem()
        .title('Landing Pages')
        .icon(PresentationIcon)
        .child(
          S.documentTypeList('landingPage')
            .title('Landing Pages')
        ),

      // ==========================================
      // INTEGRATION PARTNERS - The cards of /integrations (Partner Directory block)
      // ==========================================
      S.listItem()
        .title('Integration Partners')
        .icon(PlugIcon)
        .child(
          S.documentTypeList('integrationPartner')
            .title('Integration Partners')
            .defaultOrdering([{field: 'name', direction: 'asc'}])
        ),

      // ==========================================
      // GENERAL PAGES - General pages with root-level slugs
      // ==========================================
      S.listItem()
        .title('General Pages')
        .icon(DocumentsIcon)
        .child(
          S.documentTypeList('page')
            .title('General Pages')
        ),

      // ==========================================
      // SYSTEM PAGES - The 404 page and the other error pages
      // ==========================================
      S.listItem()
        .title('System Pages')
        .icon(CloseCircleIcon)
        .child(
          S.list()
            .title('System Pages')
            .items(
              SYSTEM_PAGES.map(({code, title}) =>
                S.listItem()
                  .id(systemPageId(code))
                  .title(`${code} ${title}`)
                  .icon(CloseCircleIcon)
                  .child(
                    S.document()
                      .schemaType('systemPage')
                      .documentId(systemPageId(code))
                      .initialValueTemplate('systemPage-by-code', {code})
                  )
              )
            )
        ),

      S.divider(),

      // ==========================================
      // FEATURES - Product Features
      // ==========================================
      S.listItem()
        .title('Features')
        .icon(BulbOutlineIcon)
        .child(
          S.documentTypeList('feature')
            .title('Features')
            .defaultOrdering([{field: 'isTemplate', direction: 'desc'}, {field: 'orderRank', direction: 'asc'}, {field: 'title', direction: 'asc'}])
        ),

      // ==========================================
      // INDUSTRIES - Industry Pages
      // ==========================================
      S.listItem()
        .title('Industries')
        .icon(EarthGlobeIcon)
        .child(
          S.documentTypeList('industry')
            .title('Industries')
            .defaultOrdering([{field: 'isTemplate', direction: 'desc'}, {field: 'orderRank', direction: 'asc'}, {field: 'title', direction: 'asc'}])
        ),

      // ==========================================
      // PRODUCT LAUNCH - Index + one page per launch
      // ==========================================
      S.listItem()
        .title('Product Launch')
        .icon(RocketIcon)
        .child(
          S.list()
            .title('Product Launch')
            .items([
              S.listItem()
                .title('Product Launch Landing')
                .icon(RocketIcon)
                .child(
                  S.document()
                    .schemaType('productLandingPage')
                    .documentId('productLandingPage')
                ),
              S.listItem()
                .title('All Product Launches')
                .icon(DocumentsIcon)
                .child(
                  S.documentTypeList('productPage')
                    .title('Product Launches')
                    .defaultOrdering([{field: 'orderRank', direction: 'asc'}, {field: 'title', direction: 'asc'}])
                ),
            ])
        ),

      // ==========================================
      // SOLUTIONS - Solution Pages
      // ==========================================
      S.listItem()
        .title('Solutions')
        .icon(ComponentIcon)
        .child(
          S.documentTypeList('solution')
            .title('Solutions')
        ),

      // ==========================================
      // PARTNERS - Partner Pages
      // ==========================================
      S.listItem()
        .title('Partners')
        .icon(LinkIcon)
        .child(
          S.documentTypeList('partner')
            .title('Partners')
        ),

      // ==========================================
      // COMPETITORS - Competitor Comparison Pages
      // ==========================================
      S.listItem()
        .title('Competitors')
        .icon(UsersIcon)
        .child(
          S.documentTypeList('competitor')
            .title('Competitors')
        ),

      // ==========================================
      // CUSTOMER STORIES - Hub + Customer Story Pages
      // ==========================================
      S.listItem()
        .title('Customer Stories')
        .icon(CommentIcon)
        .child(
          S.list()
            .title('Customer Stories')
            .items([
              S.listItem()
                .title('Customer Stories Landing')
                .icon(CommentIcon)
                .child(
                  S.document()
                    .schemaType('customerStoriesLandingPage')
                    .documentId('customerStoriesLandingPage')
                ),
              S.listItem()
                .title('All Customer Stories')
                .icon(DocumentsIcon)
                .child(
                  S.documentTypeList('customerStory')
                    .title('Customer Stories')
                ),
            ])
        ),

      // ==========================================
      // RESOURCES - Resources Hub
      // ==========================================
      S.listItem()
        .title('Resources')
        .icon(BookIcon)
        .child(
          S.list()
            .title('Resources')
            .items([
              S.listItem()
                .title('Resources Landing')
                .icon(BookIcon)
                .child(
                  S.document()
                    .schemaType('resourcesLandingPage')
                    .documentId('resourcesLandingPage')
                ),
            ])
        ),

      // ==========================================
      // REPORTS - Report Pages
      // ==========================================
      S.listItem()
        .title('Reports')
        .icon(BarChartIcon)
        .child(
          S.documentTypeList('reportPage')
            .title('Reports')
        ),

      // ==========================================
      // EVENTS - Event Pages
      // ==========================================
      S.listItem()
        .title('Events')
        .icon(CalendarIcon)
        .child(
          S.documentTypeList('eventPage')
            .title('Events')
        ),

      // ==========================================
      // WEBINARS - Webinar sign-up and on-demand pages
      // ==========================================
      S.listItem()
        .title('Webinars')
        .icon(DocumentVideoIcon)
        .child(
          S.documentTypeList('webinarPage')
            .title('Webinars')
        ),

      // ==========================================
      // LEGALS - Terms, policies and other legal pages
      // ==========================================
      S.listItem()
        .title('Legals')
        .icon(DocumentTextIcon)
        .child(
          S.documentTypeList('legalPage')
            .title('Legals')
        ),

      S.divider(),

      // ==========================================
      // BLOG POSTS
      // ==========================================
      S.listItem()
        .title('Blog Posts')
        .icon(DocumentsIcon)
        .child(
          S.documentTypeList('post')
            .title('Blog Posts')
        ),

      S.divider(),

      // ==========================================
      // GLOBALS - Global Components
      // ==========================================
      S.listItem()
        .title('Globals')
        .icon(CogIcon)
        .child(
          S.list()
            .title('Global Components')
            .items([
              S.listItem()
                .title('Header')
                .icon(TagIcon)
                .child(
                  S.document()
                    .schemaType('headerGlobal')
                    .documentId('headerGlobal')
                ),
              S.listItem()
                .title('Footer')
                .icon(TagIcon)
                .child(
                  S.document()
                    .schemaType('footerGlobal')
                    .documentId('footerGlobal')
                ),
              S.listItem()
                .title('Global Stats')
                .icon(EarthGlobeIcon)
                .child(
                  S.document()
                    .schemaType('globalStats')
                    .documentId('globalStats')
                    .title('Global Stats')
                ),
              S.listItem()
                .title('Forms')
                .icon(DocumentIcon)
                .child(
                  S.documentTypeList('hubspotForm')
                    .title('HubSpot Forms')
                ),
              S.listItem()
                .title('Widget Stats')
                .icon(TagIcon)
                .child(
                  S.document()
                    .schemaType('widgetStats')
                    .documentId('widgetStats')
                ),
              S.listItem()
                .title('Review Badges')
                .icon(TagIcon)
                .child(
                  S.document()
                    .schemaType('reviewBadgesGlobal')
                    .documentId('reviewBadgesGlobal')
                    .title('Review Badges')
                ),
              S.listItem()
                .title('Widget User Reviews')
                .icon(TagIcon)
                .child(
                  S.document()
                    .schemaType('widgetUserReviews')
                    .documentId('widgetUserReviews')
                ),
              S.listItem()
                .title('Testimonial Carousels')
                .icon(TagIcon)
                .child(
                  S.documentTypeList('testimonialCarousel')
                    .title('Testimonial Carousels')
                ),
              S.listItem()
                .title('Logo Set (Light Background)')
                .icon(TagIcon)
                .child(
                  S.document()
                    .schemaType('logoSetGlobal')
                    .documentId('logoSetGlobal')
                    .title('Logo Set (Light Background)')
                ),
              S.listItem()
                .title('Logo Set (Dark Background)')
                .icon(TagIcon)
                .child(
                  S.document()
                    .schemaType('logoSetGlobal')
                    .documentId('logoSetGlobalDark')
                    .title('Logo Set (Dark Background)')
                ),
              S.listItem()
                .title('Features Selector')
                .icon(SparklesIcon)
                .child(
                  S.document()
                    .schemaType('featuresSelectorGlobal')
                    .documentId('featuresSelectorGlobal')
                ),
              S.listItem()
                .title('Industry Selector')
                .icon(EarthGlobeIcon)
                .child(
                  S.document()
                    .schemaType('industrySelectorGlobalDoc')
                    .documentId('industrySelectorGlobal')
                ),
              S.listItem()
                .title('Feature Industry Lists')
                .icon(EarthGlobeIcon)
                .child(
                  S.documentTypeList('featureIndustryList')
                    .title('Feature Industry Lists')
                ),
              S.listItem()
                .title('Stats Set Stacked')
                .icon(TagIcon)
                .child(
                  S.document()
                    .schemaType('statsSetStackedGlobalDoc')
                    .documentId('statsSetStackedGlobal')
                ),
              S.listItem()
                .title('Chatbot Configuration')
                .icon(() => '🤖')
                .child(
                  S.document()
                    .schemaType('chatbotConfig')
                    .documentId('chatbotConfig')
                ),

              S.divider(),
              
              // ==========================================
              // Blog Post Metadata - Topics, Authors, Tags
              // ==========================================
              S.listItem()
                .title('Blog Post Metadata')
                .icon(EditIcon)
                .child(
                  S.list()
                    .title('Blog Post Metadata')
                    .items([
                      S.listItem()
                        .title('Topics')
                        .icon(TagIcon)
                        .child(
                          S.documentTypeList('blogTopic')
                            .title('Blog Topics')
                        ),
                      S.listItem()
                        .title('Authors')
                        .icon(UsersIcon)
                        .child(
                          S.documentTypeList('blogAuthor')
                            .title('Blog Authors')
                        ),
                      S.listItem()
                        .title('Tags')
                        .icon(TagIcon)
                        .child(
                          S.document()
                            .schemaType('blogTagsGlobal')
                            .documentId('blogTagsGlobal')
                            .title('Blog Tags')
                        ),
                    ])
                ),
            ])
        ),
    ])
