import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, sanityConfigured } from "../../../sanity/env";

export const sanityClient = sanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: "published",
      stega: {
        studioUrl: "/studio",
        filter: (props) => {
          const field = props.resultPath.at(-1);
          if (field === "fit" || field === "imageShape" || field === "src") return false;
          if (field === "email" || field === "phone") return true;
          return props.filterDefault(props);
        },
      },
    })
  : null;
