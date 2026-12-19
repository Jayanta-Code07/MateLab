

import pool from "../db.js";

const User_Profile={
    async createTable(){
        const query=`
        create table if not exists Profiles(
            user_id Integer primary key,
            image TEXT DEFAULT 'https://res.cloudinary.com/denm3r1wu/image/upload/v1797526931/MateLab/profilePic/yedb7t4cixlsatjb4kdh.png',
            image_public_id TEXT,
            ranking Integer not null,
            playerType varChar(50) not null,
            nationality varChar(50) not null,
            rankHistory Integer[],
            puzzelRanking Integer[],
            foreign key (user_id) references Users(user_id) on delete cascade
        );
        `;
        await pool.query(query);
    },
    async InsertNew(user_id, nationality){
        const query=`
            insert into Profiles (user_id, ranking, playerType, nationality, rankHistory, puzzelRanking)
            values ($1,1200,'beginner',$2,'{1200}', '{100}')
            returning user_id, ranking, playerType, nationality, rankHistory, puzzelRanking
            ;
        `;
        const result= await pool.query(query,[user_id, nationality]);
        return result.rows[0];
    },
    async findById(user_id){
        const query=`
            select * from Profiles
            where user_id=$1;
        `;
        const result=await pool.query(query,[user_id]);
        return result.rows[0];
    },
    async findWithUserTable(user_id){
        const query=`
            select P.user_id as user_id, U.username as username, U.email as email, U.created_at as created_at, P.ranking as ranking, P.playerType as playerType, P.nationality as nationality from Profiles as P
            inner join Users as U
            on P.user_id=U.user_id
            where P.user_id=$1;
        `;
        const result=await pool.query(query,[user_id]);
        return result.rows[0];
    },
    async UpdateImage(user_id, url, id){
        const query=`
            update Profiles
            set image=$2, image_public_id=$3
            where user_id=$1
            returning *;
        `;
        const result= await pool.query(query,[user_id, url, id]);
        return result.rows[0];
    }

}

export default User_Profile;