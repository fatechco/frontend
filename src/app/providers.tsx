"use client"
import { queryClient } from "@/lib/query-client";
import { Currency, Language } from "@/types/global";
import { QueryClientProvider } from "@tanstack/react-query";
import { PropsWithChildren, useState } from "react";

interface ProviderPros extends PropsWithChildren {
    defaulCurrency?: Currency,
    defaultLanguage?: Language
}
const Providers = ({
    children
}: ProviderPros)=>{
    const [client] = useState(()=>queryClient);
    return (
        <QueryClientProvider client={client}>
            { children}
        </QueryClientProvider>
    )
}
export default Providers;