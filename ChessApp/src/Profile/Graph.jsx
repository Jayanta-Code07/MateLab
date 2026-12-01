
import { Box } from "@mui/material";
import { LineChart,Line, Tooltip } from "recharts";
import "../ProfileStyle/Graph.css"

export default function Graph({color, graphFor}){
    const data=[{ name: 'Match 1', rank: 1200, pv: 2400, amt: 2400 }, { name: 'Match 2', rank: 1320, pv: 2400, amt: 2400 }, { name: 'Match 3', rank: 1864, pv: 2400, amt: 2400 },{ name: 'Match 4', rank: 2301, pv: 2400, amt: 2400 },{ name: 'Match 5', rank: 1199, pv: 2400, amt: 2400 }];
    return (
        <Box className="GraphBox" >
            <Box className="GraphInfo" >
                <div className="Rating-Box">
                    <div style={{
                        color : `${color}`,
                        fontSize: "0.8rem",
                        fontFamily: "Redaction, serif",
                    }} > {`${graphFor} Rating`}</div>
                    <div style={{
                        color: "#DDDAD2",
                        fontSize: "1.4rem",
                        fontWeight: "400",
                        fontFamily: "Roboto, sans-serif"
                    }} >1230</div>
                </div>
                <div className="Rating-Box">
                    <div style={{
                        color : `${color}`,
                        fontSize: "0.8rem",
                        fontFamily: "Redaction, serif",
                    }} >Global Rank</div>
                    <div style={{
                        color: "#DDDAD2",
                        fontSize: "0.8rem",
                        fontFamily: "Roboto, sans-serif"
                    }} >112034/22387790</div>
                </div>
                <div className="Rating-Box">
                    <div style={{
                        color : `${color}`,
                        fontSize: "0.8rem",
                        fontFamily: "Redaction, serif",
                    }} >{`Total ${graphFor}`}</div>
                    <div style={{
                        color: "#DDDAD2",
                        fontSize: "0.8rem",
                        fontFamily: "Roboto, sans-serif"
                    }} >45</div>
                </div>
            </Box>
            <LineChart width={450} height={100} data={data} style={{ outline: "none", cursor: "pointer" }} >
                <Line type="linear" dataKey="rank" stroke={color} />
                <Tooltip
                    labelFormatter={(label) => label}
                    contentStyle={{
                        backgroundColor: "#000000",
                        border: "2px solid #353535",
                        borderRadius: "8px",
                        padding: "10px"
                    }}
                    labelStyle={{
                        color: "white",
                        fontWeight: "bold"
                    }}
                    itemStyle={{
                        color: "white"
                    }}
                />
            </LineChart>
            <Box className="GraphFooter" >
                    <div>2024</div>
                    <div>2026</div>
            </Box>
        </Box>
    );
}