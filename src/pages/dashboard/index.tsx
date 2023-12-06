import DashboardIndex from "@/components/dashboard/DashboardIndex";
import React from "react";
import { GetServerSideProps } from "next";
import { checkServerSideAuth } from "@/utils/auth";

interface IndexPageProps {
  authenticated: boolean;
  user?: { [key: string]: any };
}

const IndexPage: React.FC<IndexPageProps> = ({ authenticated, user }) => {
  console.log(user, "userData");
  if (!authenticated) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <DashboardIndex />
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  return await checkServerSideAuth(context);
};

export default IndexPage;
