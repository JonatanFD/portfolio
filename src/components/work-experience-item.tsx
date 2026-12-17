import TimeableItem from "./timeable-item";

interface Props {
    company: string;
    brandUrl: string;
    role: string;
    period: [string, string];
    description: string;
    highlights?: string[];
}

export default function WorkExperienceItem({
    company,
    brandUrl,
    role,
    period,
    description,
    highlights,
}: Props) {
    return (
        <TimeableItem
            company={company}
            coverUrl={brandUrl}
            label={role}
            period={period}
            description={description}
            highlights={highlights}
        />
    );
}
