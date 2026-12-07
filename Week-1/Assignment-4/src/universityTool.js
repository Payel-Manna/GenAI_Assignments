
import { tool } from "@langchain/core/tools";
import { z } from "zod";

// Fictional university information supplied in the assignment.
const universityInformation = [
    {
        topic: "attendance",
        information: "Students must maintain a minimum attendance of 75%."
    },
    {
        topic: "examination",
        information: "End-term examinations begin on December 15."
    },
    {
        topic: "fees",
        information: "The semester fee payment deadline is December 5."
    },
    {
        topic: "library",
        information: "The library is open from 8 AM to 10 PM."
    },
    {
        topic: "assignments",
        information: "Late submissions carry a penalty of 10% per day."
    },
    {
        topic: "scholarship",
        information: "Students with a CGPA above 9 are eligible to apply for a merit scholarship."
    }
];

// Normal JavaScript lookup function.
export function getUniversityInformation(topic) {
    const normalizedTopic = topic.trim().toLowerCase();

    const result = universityInformation.find(
        item => item.topic === normalizedTopic
    );

    if (!result) {
        return {
            found: false,
            topic: normalizedTopic,
            information: "No university information is available for this topic."
        };
    }

    return {
        found: true,
        topic: result.topic,
        information: result.information
    };
}

// Wrap the lookup function as a LangChain custom tool.
export const getUniversityInformationTool = tool(
    async ({ topic }) => {
        console.log(`[TOOL EXECUTED] get_university_information: ${topic}`);

        const result = getUniversityInformation(topic);

        return JSON.stringify(result);
    },
    {
        name: "get_university_information",
        description:
            "Retrieves official fictional university information for one topic. " +
            "Use this tool whenever a question asks about university policies, " +
            "deadlines, attendance, examinations, fees, library hours, " +
            "assignments, scholarships, or other university-specific facts. " +
            "Call it separately for each topic when a question covers multiple topics. " +
            "For unknown topics, call the tool using the closest relevant topic " +
            "or the requested topic so it can report that information is unavailable.",
        schema: z.object({
            topic: z.string().min(1).describe(
                "One university information topic, such as attendance, fees, examination, library, assignments, or scholarship."
            )
        })
    }
);
