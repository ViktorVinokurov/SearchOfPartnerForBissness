import { GET_CATEGORIES_INACTIVE } from "@/entities/category/api";
import { Category } from "@/shared/types";
import { useState, useEffect } from "react";

export const useCategory = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    useEffect(() => {
        GET_CATEGORIES_INACTIVE(true).then(response => {
            if (response.success) {
                setCategories(response.data);
            }
        });
    }, []);
    return { categories };
}