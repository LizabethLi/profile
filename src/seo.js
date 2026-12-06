import { localePath } from './locales.js';
import { sitePath } from './paths.js';

export const absoluteUrl = (site, path) => new URL(sitePath(path), site.origin).href;
export const personId = site => absoluteUrl(site, '/#person');
const websiteId = site => absoluteUrl(site, '/#website');

function person(site, full = false) {
  const identity = {
    '@type': 'Person', '@id': personId(site), name: site.profile.name,
    url: absoluteUrl(site, localePath('/', 'en')),
  };
  if (!full) return identity;
  // Only facts already visible on the profile; internal project notes are not input.
  return {
    ...identity,
    description: site.profile.intro,
    jobTitle: site.profile.availability,
    knowsAbout: [...new Set(site.skills.groups.flatMap(group => group.items))],
    sameAs: site.socials.map(social => social.href),
    alumniOf: site.resume.education.map(item => ({ '@type': 'CollegeOrUniversity', name: item.institution })),
  };
}

function graph(site, page, fullPerson = false) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': websiteId(site),
        url: absoluteUrl(site, '/'), name: site.profile.name,
        inLanguage: ['en', 'zh-CN'], author: { '@id': personId(site) },
      },
      person(site, fullPerson),
      { ...page, isPartOf: { '@id': websiteId(site) } },
    ],
  };
}

export function profileStructuredData(site) {
  const url = absoluteUrl(site, localePath('/', site.locale));
  return graph(site, {
    '@type': 'ProfilePage', '@id': url + '#webpage', url,
    name: site.title, description: site.description, inLanguage: site.lang,
    mainEntity: { '@id': personId(site) },
    hasPart: site.systems.items.map(item => ({
      '@type': 'CreativeWork', name: item.title, description: item.summary,
      url: url + '#' + item.id + '-title', inLanguage: site.lang,
    })),
  }, true);
}

export function archiveStructuredData(site, posts, title, description) {
  const url = absoluteUrl(site, localePath('/writing/', site.locale));
  return graph(site, {
    '@type': 'CollectionPage', '@id': url + '#webpage', url,
    name: title, description, inLanguage: site.lang, author: { '@id': personId(site) },
    mainEntity: {
      '@type': 'ItemList', numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        '@type': 'ListItem', position: index + 1, name: post.title,
        url: absoluteUrl(site, post.href),
      })),
    },
  });
}

export function articleStructuredData(site, post) {
  const url = absoluteUrl(site, post.href);
  const translatedUrl = absoluteUrl(site, localePath(post.href, site.locale === 'en' ? 'zh' : 'en'));
  return graph(site, {
    '@type': 'BlogPosting', '@id': url + '#article', url,
    headline: post.title, description: post.summary, inLanguage: site.lang,
    author: person(site), mainEntityOfPage: url,
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(post.sourceUrl ? { isBasedOn: post.sourceUrl } : {}),
    [site.locale === 'en' ? 'translationOfWork' : 'workTranslation']: {
      '@type': 'BlogPosting', '@id': translatedUrl + '#article', url: translatedUrl,
      inLanguage: site.locale === 'en' ? 'zh-CN' : 'en',
    },
  });
}
