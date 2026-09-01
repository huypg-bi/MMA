import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { CARD_WIDTH, homeStyles as styles } from '@/styles/home';
import { THEME } from '@/styles/theme';
import type { Product } from '@/types';
import { api } from '@/utils/api';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { type ComponentProps, useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type IoniconsName = ComponentProps<typeof Ionicons>['name'];

interface CategoryItem {
  id: string;
  label: string;
  query: string | null;
  icon: IoniconsName;
}

const CATEGORIES: CategoryItem[] = [
  { id: 'all', label: 'All', query: null, icon: 'grid-outline' },
  { id: 'women', label: 'Women', query: "women's clothing", icon: 'woman-outline' },
  { id: 'men', label: 'Men', query: "men's clothing", icon: 'man-outline' },
  { id: 'jewelry', label: 'Jewelry', query: 'jewelery', icon: 'diamond-outline' },
  { id: 'technology', label: 'Technology', query: 'electronics', icon: 'phone-portrait-outline' },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryItem>(CATEGORIES[0]);

  useEffect(() => {
    setIsLoading(true);
    const category = selectedCategory.query;
    const request = category ? api.getProductsByCategory(category) : api.getProducts();

    request
      .then((prods) => setProducts(prods))
      .catch((e: any) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, [selectedCategory]);

  const handleRetry = useCallback(() => {
    setError(null);
    setIsLoading(true);
  }, []);

  const handleCategoryPress = useCallback((cat: CategoryItem) => {
    setSelectedCategory(cat);
  }, []);

  if (error) {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        <Ionicons name="cloud-offline-outline" size={48} color={THEME.colors.textMuted} />
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryBtn} onPress={handleRetry}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <Header showNotification />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      >
        {/* Hero Banner */}
        <Pressable style={styles.heroBanner} onPress={() => router.push('/(tabs)/categories')}>
          <Image
            source={require('@/assets/images/banner.png')}
            style={styles.heroModelImage}
            contentFit="cover"
          />
        </Pressable>

        {/* Shop By Category */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Shop By Category</Text>
            <Pressable onPress={() => router.push('/(tabs)/categories')}>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesRow}
          >
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory?.id === cat.id;
              return (
                <Pressable
                  key={cat.id}
                  style={styles.categoryItem}
                  onPress={() => handleCategoryPress(cat)}
                >
                  <View style={[styles.categoryCircle, isActive && styles.categoryCircleActive]}>
                    <Ionicons
                      name={cat.icon}
                      size={28}
                      color={isActive ? THEME.colors.white : THEME.colors.textSecondary}
                    />
                  </View>
                  <Text style={[styles.categoryLabel, isActive && styles.categoryLabelActive]}>
                    {cat.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Curated For You */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory.query ? selectedCategory.label : 'Curated For You'}
            </Text>
            <Pressable onPress={() => router.push('/(tabs)/categories')}>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={THEME.colors.primary} />
            </View>
          ) : products.length === 0 ? (
            <Text style={styles.emptyText}>No products found in this category.</Text>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.productsRow}
            >
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  style={{ width: CARD_WIDTH }}
                />
              ))}
            </ScrollView>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
