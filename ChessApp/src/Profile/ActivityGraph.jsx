


import { ActivityCalendar } from "react-activity-calendar";
import "../ProfileStyle/ActivityGraph.css";

export default function ActivityGraph() {

    // Your existing activity data
    const data = [
        {
            date: "2024-06-23",
            count: 2,
            level: 1,
        },
        {
            date: "2024-08-02",
            count: 16,
            level: 4,
        },
        {
            date: "2024-11-29",
            count: 11,
            level: 3,
        },
    ];

    // Get the year from your activity data
    const year = new Date(data[0].date + "T00:00:00").getFullYear();

    // Store existing activities by date
    const activityMap = new Map(
        data.map(activity => [activity.date, activity])
    );

    // Generate all dates from January 1 to December 31
    const daysInYear = (
        new Date(Date.UTC(year + 1, 0, 1)) -
        new Date(Date.UTC(year, 0, 1))
    ) / (1000 * 60 * 60 * 24);

    const fullYearData = Array.from(
        { length: daysInYear },
        (_, index) => {

            const date = new Date(
                Date.UTC(year, 0, index + 1)
            ).toISOString().slice(0, 10);

            return activityMap.get(date) || {
                date,
                count: 0,
                level: 0,
            };
        }
    );

    return (
        <div className="activity-calendar">

            <ActivityCalendar
                data={fullYearData}
                colorScheme="dark"

                blockSize={18}
                blockMargin={4}
                blockRadius={3}
                fontSize={14}

                theme={{
                    dark: [
                        "#303030",
                        "#64120D",
                        "#991A12",
                        "#CC1C11",
                        "#FF1A0A"
                    ]
                }}

                labels={{
                    months: [
                        "January",
                        "February",
                        "March",
                        "April",
                        "May",
                        "June",
                        "July",
                        "August",
                        "September",
                        "October",
                        "November",
                        "December"
                    ]
                }}

                showWeekdayLabels={false}
                showMonthLabels={true}
                showTotalCount={true}
                showColorLegend={true}
            />

        </div>
    );
}
