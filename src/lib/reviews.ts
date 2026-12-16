/**
 * Client review data for Home Base Mortgage Group, LLC.
 *
 * Reviews are collected from more than one platform. Every entry below was
 * copied from the source platform by the owner or scraped from the public
 * profile — nothing here is invented or paraphrased.
 *
 * - Google Business Profile: 5.0 across 18 reviews (all five-star).
 * - Zillow lender profile (Ian Bushover, NMLS# 324863): 5.0 across 26 reviews.
 *   The 10 most recent Zillow reviews are included below.
 */

export type ReviewPlatform = "google" | "zillow";

export interface Review {
  id: string;
  platform: ReviewPlatform;
  reviewerName: string;
  location?: string;
  rating: number;
  /** Display date exactly as shown on the source platform. */
  date: string;
  /** Optional review headline (Zillow reviews carry one). */
  title?: string;
  text: string;
  sourceUrl: string;
  /** Loan details shown on the source platform, when available. */
  loanType?: string;
  loanStatus?: string;
  /** True when the source platform marks the reviewer as a verified contact. */
  verified?: boolean;
}

export interface ReviewSource {
  platform: ReviewPlatform;
  label: string;
  rating: number;
  reviewCount: number;
  url: string;
  writeUrl: string;
}

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Home+Base+Mortgage+Group+Scarborough+ME";

const ZILLOW_PROFILE_URL =
  "https://www.zillow.com/lender-profile/Ian%20Bushover/";

export const REVIEW_SOURCES: Record<ReviewPlatform, ReviewSource> = {
  google: {
    platform: "google",
    label: "Google",
    rating: 5.0,
    reviewCount: 18,
    url: GOOGLE_MAPS_URL,
    writeUrl: GOOGLE_MAPS_URL,
  },
  zillow: {
    platform: "zillow",
    label: "Zillow",
    rating: 5.0,
    reviewCount: 26,
    url: ZILLOW_PROFILE_URL,
    writeUrl:
      "https://www.zillow.com/mortgage/lender-review/?screenName=Ian%20Bushover",
  },
};

/** All 18 verified Google reviews, newest-first. */
export const GOOGLE_REVIEWS: Review[] = [
  {
    id: "g-1",
    platform: "google",
    reviewerName: "Luke Hayward",
    rating: 5,
    date: "2 weeks ago",
    text: "I'm a real estate agent and refer my clients to Jacob Auger at Home Base Mortgage Group whenever they're in need of financing, and I genuinely can't recommend them enough. Jacob is extremely knowledgeable, responsive, honest, and always takes the time to explain the process clearly to buyers. In real estate, having a lender who communicates well, stays ahead of deadlines, and can be counted on when things get complicated makes a huge difference, and Jacob consistently delivers. I've also had the opportunity to meet the owner of Home Base Mortgage Group, and it's easy to see why the company operates at such a high level. He runs a very good company, and it shows in the professionalism, service, and care their team provides. Every client I've sent their way has been taken care of exceptionally well, and I always feel confident knowing they're in good hands. Home Base Mortgage Group is an outstanding company, and I truly can't recommend them enough.",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-2",
    platform: "google",
    reviewerName: "Taylor Mitsin",
    rating: 5,
    date: "2 months ago",
    text: "My boyfriend and I just bought our first home and we used Jake from Home Base Mortgage. He was absolutely amazing through every step of the process. His communication was top notch. He made what is usually a stressful process very easy and seamless. He worked with us through every step, including the complications, and went above and beyond to make sure we were taken care of. I genuinely could not recommend him more to anyone in need of a mortgage lender!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-3",
    platform: "google",
    reviewerName: "Alex Berthiaume",
    rating: 5,
    date: "3 months ago",
    text: "Ian is very easy to work with and communicates well about the process. He made a tedious process painless, strongly recommend!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-4",
    platform: "google",
    reviewerName: "Jessica Auer",
    rating: 5,
    date: "4 months ago",
    text: "Highly recommend Home Base Mortgage Group. Ian is fantastic! He is extremely knowledgeable, professional, and responsive. He made it easy for us throughout the entire home buying process by providing all the answers and tools we needed along the way to obtain financing, from day one through the closing.",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-5",
    platform: "google",
    reviewerName: "Pat Wolfe",
    rating: 5,
    date: "4 months ago",
    text: "Smooth and easy process with Ian! Highly recommend his services. He was great with communication and available for questions when needed when buying our new home. Will absolutely use him in the future!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-6",
    platform: "google",
    reviewerName: "Florent Hoxha",
    rating: 5,
    date: "a year ago",
    text: "I used Ian for my mortgage and also a few times to refinance. Also recommended him to family and friends. They do an amazing job making the process easy and quick. Ian is always available to answer any questions and also a great guide for anything mortgage. Him and his team are the Best in the Business.",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-7",
    platform: "google",
    reviewerName: "Luke Morris",
    rating: 5,
    date: "a year ago",
    text: "Ian has been an integral part of my real estate business for 6 years. As a realtor I've worked with a lot of lenders and I can confidently say that Ian and the team at Home Base Mortgage are the cream of the crop. If you're looking for a lender that will take the time to really explain to you the the ins and outs of financing a home purchase, and will do everything in their power to get even the most complicated deals closed, Ian is your guy!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-8",
    platform: "google",
    reviewerName: "Donavin Henson",
    rating: 5,
    date: "a year ago",
    text: "Very thorough with all of your finances to make sure you're set for your home. Quick to communicate and works efficiently. Highly recommend working with Ian.",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-9",
    platform: "google",
    reviewerName: "Kim Bartlett",
    rating: 5,
    date: "2 years ago",
    text: "We have used Ian to buy our last 2 homes. He has kept us informed of everything that needed to be done along the way and where we were in the process. Ian was extremely prompt at getting back to us with any concerns or questions. I would highly recommend Ian for any of your mortgage needs! Kim & Kenny Bartlett",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-10",
    platform: "google",
    reviewerName: "Daniel Chasse",
    rating: 5,
    date: "2 years ago",
    text: "Working with Ian was great! He was there for us along every step of the way buying our home. If we ever had any questions he was always more than willing to go the extra mile to answer them!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-11",
    platform: "google",
    reviewerName: "Reef",
    rating: 5,
    date: "2 years ago",
    text: "Ian is an absolute rockstar! When we moved from Colorado to Maine, Ian was our financial rock throughout this stressful time. If you're looking for someone who takes care of everything, even the little things you don't think of, Ian's your guy. He's so prepared, honest, and a total hustler! Don't miss out on this amazing person. Highly recommended!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-12",
    platform: "google",
    reviewerName: "John Rizeakos",
    rating: 5,
    date: "2 years ago",
    text: "Have nothing but good things to say. They made my buying experience very easy. Ian is professional, and knows how to get the job done right. Highly recommend!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-13",
    platform: "google",
    reviewerName: "JJ Marcigliano",
    rating: 5,
    date: "4 years ago",
    text: "Ian was absolutely awesome for our first house buying experience. He was helping us and answering question before we even decided to go with Home Base. Made it so we closed in under 45 days with no hiccups. Would highly recommend and we got locked in at a super low rate!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-14",
    platform: "google",
    reviewerName: "Leah Carter",
    rating: 5,
    date: "4 years ago",
    text: "I would highly recommend Ian to anyone looking for a knowledgeable and trust worthy mortgage broker! As first time home buyers, he made this process seem much less daunting than we expected. His responsiveness made us feel supported through the entire process. We never once felt like we were just another client to Ian!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-15",
    platform: "google",
    reviewerName: "Karen Tanguay",
    rating: 5,
    date: "4 years ago",
    text: "I just recently purchased my second home. Brittney & Ian at Home Base Mortgage were absolutely amazing to work with. I highly recommend them as they were knowledgeable, efficient and extremely friendly to work with. The whole process was extremely smooth and I could not be happier! I will refer all my friends to Home Base Mortgage for any of their mortgage needs!:-)",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-16",
    platform: "google",
    reviewerName: "Noah Coyle",
    rating: 5,
    date: "5 years ago",
    text: "As a first time home buyer I was overwhelmed with the financial aspect of purchasing a home. My realtor suggested I speak with Ian and I am glad I did. Ian called me and took the time to explain the home buying process and what options I had for a mortgage. He was always available and kept me up to date with the home buying process.",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-17",
    platform: "google",
    reviewerName: "Calvin Stevens",
    rating: 5,
    date: "5 years ago",
    text: "As a first time home buyer and not knowing anything about purchasing, Ian Bushover made it into a cake walk. I appreciate all the work he had done for me, and look forward to working with him again in the future. I highly recommend reaching out the Home Base Mortgage Group, LLC when planning on purchasing a new home, especially if you're a first time buyer!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
  {
    id: "g-18",
    platform: "google",
    reviewerName: "Bailey Pate",
    rating: 5,
    date: "6 years ago",
    text: "I'm a real estate agent, so I work with many different lenders on a regular basis. I chose to use Ian Bushover at Home Base Mortgage Group for financing on my first home. The decision was easy... Ian is by far one of the best lenders out there. His communication, experience, and level of service are far above his competition. Ian truly cares about his clients and it shows. I highly recommend Ian Bushover at Home Base Mortgage Group to anyone looking for financing services. Five stars all the way!",
    sourceUrl: GOOGLE_MAPS_URL,
  },
];

/** The 10 most recent Zillow lender reviews for Ian Bushover (5.0 across 26). */
export const ZILLOW_REVIEWS: Review[] = [
  {
    id: "z-1",
    platform: "zillow",
    reviewerName: "hoybr",
    location: "Gorham, ME",
    rating: 5,
    date: "December 2021",
    title: "Refinancing",
    text: "I worked with Ian on refinancing my home, and it couldn't have gone smoother. I barely had to do anything other than send him a few documents and it was taken care of. He was fantastic.",
    loanType: "15-year fixed conventional",
    loanStatus: "Closed Oct 2021",
    sourceUrl: ZILLOW_PROFILE_URL,
  },
  {
    id: "z-2",
    platform: "zillow",
    reviewerName: "Leah Carter",
    location: "Saco, ME",
    rating: 5,
    date: "September 2021",
    title: "First time home buying experience",
    text: "I would highly recommend Ian to anyone looking for a knowledgeable and trust worthy mortgage broker! As first time home buyers, he made this process seem much less daunting than we expected. His responsiveness made us feel supported through the entire process. We never once felt like we were just another client to Ian!",
    loanType: "Purchase",
    loanStatus: "Closed Aug 2021",
    sourceUrl: ZILLOW_PROFILE_URL,
  },
  {
    id: "z-3",
    platform: "zillow",
    reviewerName: "Calvin Stevens",
    location: "Bath, ME",
    rating: 5,
    date: "August 2021",
    title: "Best first time home buying experience!",
    text: "Ian was fantastic from start to finish. I knew little to nothing about purchasing a home and he made it a cake walk. I was able to reach out with questions I had anytime, as well as had plenty of information given to me that made it easy to understand.",
    loanType: "Purchase",
    loanStatus: "Closed Aug 2021",
    sourceUrl: ZILLOW_PROFILE_URL,
  },
  {
    id: "z-4",
    platform: "zillow",
    reviewerName: "Madeleine Pryor",
    location: "Portland, ME",
    rating: 5,
    date: "July 2021",
    title: "Highly recommend for first-time home buyers!",
    text: "Ian was so helpful and patient from start to finish. He thoroughly explained the home-buying process, helping prepare me for the crazy market we are in right now and making sure I got a good deal. I felt like no question was too small to ask.",
    loanType: "30-year fixed conventional",
    loanStatus: "Closed Jul 2021",
    sourceUrl: ZILLOW_PROFILE_URL,
  },
  {
    id: "z-5",
    platform: "zillow",
    reviewerName: "Riley O'Donnell",
    location: "Saco, ME",
    rating: 5,
    date: "July 2021",
    title: "Couldn't have made things easier",
    text: "Ian was recommended through a friend I couldn't be happier with how things went. Any question I had Ian was always very responsive and knowledgeable and the whole process went through without a hitch. 11/10 would recommend Ian to everyone.",
    loanType: "30-year fixed conventional",
    loanStatus: "Closed Jul 2021",
    sourceUrl: ZILLOW_PROFILE_URL,
  },
  {
    id: "z-6",
    platform: "zillow",
    reviewerName: "blcharge",
    location: "Saco, ME",
    rating: 5,
    date: "July 2021",
    title: "Loan / sale of my house",
    text: "Ian, was a pleasure to work with. We have been out of the housing market for 33 years, Ian made the process seamless. He worked with our real estate agent to make sure we had everything that we needed to close on our new house.",
    loanType: "30-year fixed conventional",
    loanStatus: "Closed Jun 2021",
    sourceUrl: ZILLOW_PROFILE_URL,
  },
  {
    id: "z-7",
    platform: "zillow",
    reviewerName: "NoahCoyle",
    location: "Warren, ME",
    rating: 5,
    date: "July 2021",
    title: "Above and beyond",
    text: "As a first time home buyer I was overwhelmed with the financial aspect of purchasing a home. My realtor suggested I speak with Ian and I am glad I did. Ian called me and took the time to explain the home buying process and what options I had for a mortgage. He was always available and kept me up to date with the home buying process.",
    loanType: "30-year fixed conventional",
    loanStatus: "Closed Jul 2021",
    sourceUrl: ZILLOW_PROFILE_URL,
  },
  {
    id: "z-8",
    platform: "zillow",
    reviewerName: "Michael Robin",
    location: "Bath, ME",
    rating: 5,
    date: "August 2020",
    title: "Outperforming the competition",
    text: "As a self employed / first time home buyer I don't think anyone else could have made this process as streamlined and stress free as Ian did. A friend had recommended Ian and now I know why. Ian provided me with expert help, amazing knowledge and most importantly peace of mind.",
    loanType: "30-year fixed conventional",
    loanStatus: "Closed Aug 2020",
    sourceUrl: ZILLOW_PROFILE_URL,
  },
  {
    id: "z-9",
    platform: "zillow",
    reviewerName: "zuser201710111631456",
    location: "Lyman, ME",
    rating: 5,
    date: "March 2020",
    title: "Genuine and professional",
    text: "I was lucky enough to work with Ian in February. Speaking with Ian over the phone I immediately knew I was in good hands. Ian made the process of buying a home much less stressful. I was impressed how simple he made the process.",
    loanType: "30-year fixed conventional",
    loanStatus: "Closed Feb 2020",
    verified: true,
    sourceUrl: ZILLOW_PROFILE_URL,
  },
  {
    id: "z-10",
    platform: "zillow",
    reviewerName: "Nate Mullet",
    location: "Bowdoinham, ME",
    rating: 5,
    date: "March 2020",
    title: "Phenomenal!",
    text: "I was a first time home buyer without a clue in the world about to purchase my first home. Ian walked me through the process step by step and made it easy. Ian's constant communication of the upcoming steps took all of the guess work out of the home buying process.",
    loanType: "30-year fixed VA",
    loanStatus: "Closed Oct 2019",
    sourceUrl: ZILLOW_PROFILE_URL,
  },
];

/** Interleave both platforms so the default "All reviews" view is mixed. */
const interleave = (a: Review[], b: Review[]): Review[] => {
  const merged: Review[] = [];
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i += 1) {
    if (a[i]) merged.push(a[i]);
    if (b[i]) merged.push(b[i]);
  }
  return merged;
};

export const ALL_REVIEWS: Review[] = interleave(GOOGLE_REVIEWS, ZILLOW_REVIEWS);

/** Reviews for a given platform filter. */
export const reviewsFor = (platform: "all" | ReviewPlatform): Review[] => {
  if (platform === "google") return GOOGLE_REVIEWS;
  if (platform === "zillow") return ZILLOW_REVIEWS;
  return ALL_REVIEWS;
};
