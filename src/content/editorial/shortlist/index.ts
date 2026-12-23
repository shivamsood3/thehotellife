import { newYorkReviews } from "./new-york";
import { parisReviews } from "./paris";
import { londonReviews } from "./london";
import { hongKongReviews } from "./hong-kong";
import { singaporeReviews } from "./singapore";
import { bangkokReviews } from "./bangkok";
import { indiaCelebrationReviews } from "./india-celebrations";
import { udaipurReviews } from "./udaipur";
import { jodhpurReviews } from "./jodhpur";
import { jaipurReviews } from "./jaipur";
import { goaReviews } from "./goa";
import { newDelhiReviews } from "./new-delhi";
import { mumbaiReviews } from "./mumbai";

/** Reviews of every hotel in the "best hotels" lists that had none before December 2026. */
export const shortlistReviews = [
  ...newYorkReviews,
  ...parisReviews,
  ...londonReviews,
  ...hongKongReviews,
  ...singaporeReviews,
  ...bangkokReviews,
  ...indiaCelebrationReviews,
  ...udaipurReviews,
  ...jodhpurReviews,
  ...jaipurReviews,
  ...goaReviews,
  ...newDelhiReviews,
  ...mumbaiReviews,
];
