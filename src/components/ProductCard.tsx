import React, { useState, useEffect } from 'react';
import {
  ShoppingCart,
  Check,
  ShieldCheck,
  ArrowUpRight,
  Cpu,
  Star,
  Layers,
  Flame,
  LayoutGrid,
  AlertCircle,
  Box,
} from 'lucide-react';
import {
  ProductItem,
  SeriesModelVariant,
  CONTROLLER_IO_BOARD_OPTIONS,
  CONTROLLER_PANEL_OPTIONS,
  PanelOptionId,
  IOBoardOption,
  AxisVariantOption,
  applyPanelPicturesToGallery,
  buildPanelPricesFromBase,
  buildPanelPricesFromCE,
  stripAxisCountFromText,
  stripPanelInfoFromText,
  hasPanelOptionInProduct,
  is1500SeriesController,
  isStandaloneIOBoardProduct,
} from '../data/products';

interface ProductCardProps {
  product: ProductItem;
  activeSubcategory?: string | null;
  onAddToCart: (
    product: ProductItem,
    quantity?: number,
    selectedIOBoard?: IOBoardOption
  ) => void;
  onSelectProduct: (product: ProductItem) => void;
  rankBadge?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  activeSubcategory = null,
  onAddToCart,
  onSelectProduct,
  rankBadge,
}) => {
  const seriesVariants: SeriesModelVariant[] = product.seriesVariants || [];
  const [selectedSeriesVariantId, setSelectedSeriesVariantId] =
    useState<string>(() => {
      if (seriesVariants.length > 0 && activeSubcategory) {
        const matched = seriesVariants.find(
          (v) =>
            v.subcategory.toLowerCase() === activeSubcategory.toLowerCase()
        );
        if (matched) return matched.id;
      }
      return seriesVariants[0]?.id || product.id;
    });

  useEffect(() => {
    if (seriesVariants.length > 0 && activeSubcategory) {
      const matched = seriesVariants.find(
        (v) => v.subcategory.toLowerCase() === activeSubcategory.toLowerCase()
      );
      if (matched) {
        setSelectedSeriesVariantId(matched.id);
      }
    }
  }, [activeSubcategory, product.id]);

  const activeSeriesVariant: SeriesModelVariant | undefined =
    seriesVariants.length > 0
      ? seriesVariants.find((v) => v.id === selectedSeriesVariantId) ||
        seriesVariants[0]
      : undefined;

  const effectiveProduct: ProductItem = activeSeriesVariant
    ? {
        ...product,
        modelNumber: activeSeriesVariant.modelNumber,
        baseModelNumber: activeSeriesVariant.modelNumber,
        title: activeSeriesVariant.title,
        description: activeSeriesVariant.description,
        subcategory: activeSeriesVariant.subcategory,
        features: activeSeriesVariant.features,
        specs: activeSeriesVariant.specs,
        compatibility: activeSeriesVariant.compatibility,
        price: activeSeriesVariant.price,
        exwRmb: activeSeriesVariant.exwRmb,
        packedWeightKg: activeSeriesVariant.packedWeightKg,
        woodenBoxDimensions: activeSeriesVariant.woodenBoxDimensions,
        bodyWeightKg: activeSeriesVariant.bodyWeightKg,
        cabinetWeightKg: activeSeriesVariant.cabinetWeightKg,
        hasPanelOptions: activeSeriesVariant.hasPanelOptions,
        rawPanelType: activeSeriesVariant.rawPanelType,
        panelPrices: activeSeriesVariant.panelPrices,
        hasIOBoardOption: activeSeriesVariant.hasIOBoardOption,
        axisVariants: activeSeriesVariant.axisVariants,
        servoConfigOptions: activeSeriesVariant.servoConfigOptions,
        images: activeSeriesVariant.images,
        imageLabels: activeSeriesVariant.imageLabels,
        defaultImageIndex: activeSeriesVariant.defaultImageIndex,
        stockCount: activeSeriesVariant.stockCount,
        inStock: activeSeriesVariant.inStock,
      }
    : product;

  const axisVariants: AxisVariantOption[] = effectiveProduct.axisVariants || [];
  const [selectedAxisId, setSelectedAxisId] = useState<string>(
    axisVariants[0]?.id || effectiveProduct.id
  );
  const [selectedPanelId, setSelectedPanelId] = useState<PanelOptionId | null>(
    null
  );
  const [panelSelectionError, setPanelSelectionError] =
    useState<boolean>(false);

  useEffect(() => {
    setSelectedAxisId(
      effectiveProduct.axisVariants?.[0]?.id || effectiveProduct.id
    );
    setSelectedPanelId(null);
    setPanelSelectionError(false);
  }, [product.id, selectedSeriesVariantId]);

  const activeAxis: AxisVariantOption | undefined =
    axisVariants.find((v) => v.id === selectedAxisId) || axisVariants[0];

  const hasPanelOptions = Boolean(
    effectiveProduct.hasPanelOptions ||
      hasPanelOptionInProduct(effectiveProduct)
  );
  const is1500Series = is1500SeriesController(effectiveProduct);
  const activePanelOption = selectedPanelId
    ? CONTROLLER_PANEL_OPTIONS.find((p) => p.id === selectedPanelId)
    : undefined;

  // Active images: prefer the active axis variant's custom base image if uploaded, else fallback to merged product images
  const activeAxisHasCustomImg = Boolean(
    activeAxis?.images
      ?.slice(0, 4)
      .some(
        (img) =>
          img &&
          img.trim().length > 0 &&
          !img.startsWith('data:image/svg+xml')
      )
  );
  const rawDisplayImages: string[] =
    activeAxisHasCustomImg && activeAxis?.images
      ? activeAxis.images
      : effectiveProduct.images;

  const rawDisplayImageLabels: string[] =
    activeAxisHasCustomImg && activeAxis?.imageLabels?.length
      ? activeAxis.imageLabels
      : effectiveProduct.imageLabels;

  const { images: displayImages, imageLabels: displayImageLabels } =
    hasPanelOptions
      ? applyPanelPicturesToGallery(rawDisplayImages, rawDisplayImageLabels, {
          modelNumber:
            effectiveProduct.baseModelNumber || effectiveProduct.modelNumber,
          baseModelNumber: effectiveProduct.baseModelNumber,
          title: effectiveProduct.title,
          description: effectiveProduct.description,
          hasPanelOptions: true,
        })
      : { images: rawDisplayImages, imageLabels: rawDisplayImageLabels };

  const rawDefaultIdx =
    activeAxisHasCustomImg && typeof activeAxis?.defaultImageIndex === 'number'
      ? activeAxis.defaultImageIndex
      : effectiveProduct.defaultImageIndex;

  const candidateDefaultIdx =
    typeof rawDefaultIdx === 'number' &&
    rawDefaultIdx >= 0 &&
    rawDefaultIdx < displayImages.length
      ? rawDefaultIdx
      : 0;

  const firstNonEmptyIdx = displayImages.findIndex((u) => Boolean(u?.trim()));
  const defaultIdx =
    displayImages[candidateDefaultIdx]?.trim()
      ? candidateDefaultIdx
      : firstNonEmptyIdx !== -1
      ? firstNonEmptyIdx
      : 0;

  const [selectedImageIndex, setSelectedImageIndex] =
    useState<number>(defaultIdx);
  const [selectedIOBoardId, setSelectedIOBoardId] = useState<string>(
    CONTROLLER_IO_BOARD_OPTIONS[0].id
  );
  const servoConfigOptions = effectiveProduct.servoConfigOptions || [];
  const matchedServoDrivers = product.matchedServoDrivers || [];
  const [selectedServoConfigId, setSelectedServoConfigId] = useState<
    'base' | 'brake' | 'absolute'
  >(servoConfigOptions[0]?.id || 'base');
  const [servoBundleMode, setServoBundleMode] = useState<
    'set' | 'motor' | 'driver'
  >('set');
  const [selectedDriverId, setSelectedDriverId] = useState<string>(
    matchedServoDrivers[0]?.id || ''
  );
  const [justAdded, setJustAdded] = useState<boolean>(false);

  useEffect(() => {
    setSelectedImageIndex(defaultIdx);
    setSelectedServoConfigId(
      effectiveProduct.servoConfigOptions?.[0]?.id || 'base'
    );
  }, [
    product.id,
    selectedSeriesVariantId,
    selectedAxisId,
    defaultIdx,
    effectiveProduct.servoConfigOptions,
  ]);

  useEffect(() => {
    setServoBundleMode('set');
    setSelectedDriverId(product.matchedServoDrivers?.[0]?.id || '');
  }, [product.id, product.matchedServoDrivers]);

  const handleSelectServoBundleMode = (mode: 'set' | 'motor' | 'driver') => {
    setServoBundleMode(mode);
    if (matchedServoDrivers.length > 0 && displayImages.length >= 3) {
      setSelectedImageIndex(mode === 'set' ? 0 : mode === 'motor' ? 1 : 2);
    }
  };

  const handleSelectPanel = (
    panelOpt: (typeof CONTROLLER_PANEL_OPTIONS)[number]
  ) => {
    setSelectedPanelId(panelOpt.id);
    setPanelSelectionError(false);
    if (!is1500Series) {
      const panelImgIdx = displayImageLabels.findIndex(
        (lbl) => lbl?.toUpperCase() === panelOpt.tagLabel.toUpperCase()
      );
      if (panelImgIdx !== -1 && displayImages[panelImgIdx]?.trim()) {
        setSelectedImageIndex(panelImgIdx);
      }
    }
  };

  const handleThumbnailClick = (idx: number, slotLabel: string) => {
    setSelectedImageIndex(idx);
    const panelMatch = slotLabel.match(/^(A|B|C|E)-Panel$/i);
    if (panelMatch) {
      setSelectedPanelId(panelMatch[1].toUpperCase() as PanelOptionId);
      setPanelSelectionError(false);
    }
  };

  const activeServoConfig =
    servoConfigOptions.length > 0
      ? servoConfigOptions.find((opt) => opt.id === selectedServoConfigId) ||
        servoConfigOptions[0]
      : undefined;

  const activeMatchedDriver =
    matchedServoDrivers.length > 0
      ? matchedServoDrivers.find((d) => d.id === selectedDriverId) ||
        matchedServoDrivers[0]
      : undefined;

  const isController =
    (effectiveProduct.category === 'Controllers' ||
      Boolean(effectiveProduct.hasIOBoardOption)) &&
    !isStandaloneIOBoardProduct(effectiveProduct);

  const activeIOBoard: IOBoardOption | undefined = isController
    ? CONTROLLER_IO_BOARD_OPTIONS.find((opt) => opt.id === selectedIOBoardId) ||
      CONTROLLER_IO_BOARD_OPTIONS[0]
    : undefined;

  const fallbackAxisOrBasePrice =
    activeAxis && activeAxis.price > 0
      ? activeAxis.price
      : effectiveProduct.price;

  const rawActivePanelPrices =
    activeAxis?.panelPrices ||
    effectiveProduct.panelPrices ||
    (hasPanelOptions
      ? effectiveProduct.rawPanelType === 'CE'
        ? buildPanelPricesFromCE(fallbackAxisOrBasePrice)
        : buildPanelPricesFromBase(fallbackAxisOrBasePrice)
      : undefined);

  const activePanelPrices =
    rawActivePanelPrices && rawActivePanelPrices.A > 0
      ? buildPanelPricesFromBase(rawActivePanelPrices.A)
      : rawActivePanelPrices;

  const defaultPanelDisplayPrice =
    activePanelPrices?.A ??
    activePanelPrices?.defaultDisplayPrice ??
    fallbackAxisOrBasePrice;

  const panelSpecificPrice = hasPanelOptions
    ? selectedPanelId && activePanelPrices
      ? activePanelPrices[selectedPanelId]
      : defaultPanelDisplayPrice
    : undefined;

  const panelPriceDelta =
    hasPanelOptions &&
    selectedPanelId &&
    panelSpecificPrice !== undefined &&
    defaultPanelDisplayPrice > 0
      ? panelSpecificPrice - defaultPanelDisplayPrice
      : 0;

  const motorUnitPricePKR = activeServoConfig
    ? activeServoConfig.price
    : effectiveProduct.price;

  const basePricePKR =
    matchedServoDrivers.length > 0 && activeMatchedDriver
      ? servoBundleMode === 'set'
        ? motorUnitPricePKR + activeMatchedDriver.price
        : servoBundleMode === 'driver'
        ? activeMatchedDriver.price
        : motorUnitPricePKR
      : activeServoConfig
      ? activeServoConfig.price
      : panelSpecificPrice !== undefined
      ? panelSpecificPrice
      : activeAxis
      ? activeAxis.price
      : effectiveProduct.price;
  const effectivePricePKR =
    basePricePKR + (activeIOBoard ? activeIOBoard.priceDelta : 0);

  const displayStockCount = activeAxis
    ? activeAxis.stockCount
    : effectiveProduct.stockCount;
  const displayStockStatus =
    (activeAxis ? activeAxis.stockStatus : effectiveProduct.stockStatus) ||
    (displayStockCount > 0 ? 'In Stock' : 'Pre-Order');
  const rawTitle = activeAxis?.title || effectiveProduct.title || '';
  const rawDescription =
    activeAxis?.description || effectiveProduct.description || '';
  const displayTitle = stripPanelInfoFromText(
    effectiveProduct.category === 'Controllers'
      ? stripAxisCountFromText(rawTitle)
      : rawTitle
  );
  const displayDescription = stripPanelInfoFromText(
    effectiveProduct.category === 'Controllers'
      ? stripAxisCountFromText(rawDescription)
      : rawDescription
  );
  const displayModelHeader = stripPanelInfoFromText(
    effectiveProduct.baseModelNumber || effectiveProduct.modelNumber
  );

  const buildSelectedProductPayload = (): ProductItem => {
    if (matchedServoDrivers.length > 0 && activeMatchedDriver) {
      if (servoBundleMode === 'driver') {
        return {
          ...effectiveProduct,
          id: activeMatchedDriver.id,
          modelNumber: activeMatchedDriver.modelNumber,
          title: `SZGH Digital AC Servo Driver — ${activeMatchedDriver.modelNumber}`,
          subcategory: 'Servo Driver',
          description: activeMatchedDriver.spec,
          price: activeMatchedDriver.price,
          images: [activeMatchedDriver.image],
          imageLabels: ['SZGH-E7 Digital Servo Driver'],
          defaultImageIndex: 0,
        };
      }
      if (servoBundleMode === 'set') {
        const cfgTag = activeServoConfig ? ` (${activeServoConfig.shortLabel})` : '';
        return {
          ...effectiveProduct,
          id: `${effectiveProduct.id}-${activeServoConfig?.id || 'base'}-set-${activeMatchedDriver.id}`,
          modelNumber: `${displayModelHeader}${cfgTag} + ${activeMatchedDriver.modelNumber}`,
          title: `${displayTitle || displayModelHeader}${cfgTag} + ${activeMatchedDriver.modelNumber} Driver Set`,
          description: `${displayDescription} | Matched Driver: ${activeMatchedDriver.spec}`,
          price: motorUnitPricePKR + activeMatchedDriver.price,
          images: displayImages,
          defaultImageIndex: 0,
        };
      }
    }
    if (activeServoConfig) {
      return {
        ...effectiveProduct,
        id: `${effectiveProduct.id}-${activeServoConfig.id}`,
        modelNumber: `${displayModelHeader} (${activeServoConfig.shortLabel})`,
        title: `${displayTitle || displayModelHeader} — ${activeServoConfig.shortLabel}`,
        description: displayDescription,
        price: activeServoConfig.price,
        images: displayImages,
        defaultImageIndex: defaultIdx,
      };
    }
    const chosenPanelLabel = activePanelOption?.label || 'A Panel';
    const panelSuffix = hasPanelOptions ? `, ${chosenPanelLabel}` : '';
    const panelIdSuffix = hasPanelOptions
      ? `-panel-${selectedPanelId || 'A'}`
      : '';
    if (!activeAxis) {
      return {
        ...effectiveProduct,
        id: `${effectiveProduct.id}${panelIdSuffix}`,
        modelNumber: hasPanelOptions
          ? `${displayModelHeader} (${chosenPanelLabel})`
          : displayModelHeader,
        title: displayTitle || displayModelHeader,
        description: displayDescription,
        price: basePricePKR,
        images: displayImages,
        defaultImageIndex: defaultIdx,
      };
    }
    return {
      ...effectiveProduct,
      id: `${activeAxis.id}${panelIdSuffix}`,
      modelNumber: `${displayModelHeader} (${activeAxis.axisLabel}${panelSuffix})`,
      title: displayTitle || displayModelHeader,
      description: displayDescription,
      price: basePricePKR,
      stockCount: activeAxis.stockCount,
      stockStatus: activeAxis.stockStatus,
      images: displayImages,
      defaultImageIndex: defaultIdx,
    };
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasPanelOptions && !selectedPanelId) {
      setPanelSelectionError(true);
      return;
    }
    onAddToCart(buildSelectedProductPayload(), 1, activeIOBoard);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article
      onClick={() => onSelectProduct(effectiveProduct)}
      className="group relative flex flex-col bg-white dark:bg-[#11161F] border border-slate-200/90 dark:border-slate-800/90 hover:border-[#0052A3]/70 dark:hover:border-[#3B8BFF]/70 rounded-xl overflow-hidden cnc-card-surface transition-all duration-200 hover:-translate-y-1 cursor-pointer"
    >
      {/* Top 2px Precision Cobalt Reveal Hairline */}
      <span className="pointer-events-none absolute top-0 inset-x-0 z-10 h-[2px] bg-[#0052A3] dark:bg-[#3B8BFF] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

      {/* Main Display Image Area */}
      <div className="relative aspect-4/3 w-full bg-gradient-to-b from-[#F4F6F9] to-white dark:from-[#0C1017] dark:to-[#11161F] overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-center">
        {displayImages[selectedImageIndex] ||
        displayImages[defaultIdx] ||
        displayImages.find((u) => Boolean(u?.trim())) ? (
          <img
            src={
              displayImages[selectedImageIndex] ||
              displayImages[defaultIdx] ||
              displayImages.find((u) => Boolean(u?.trim()))
            }
            alt={`${displayTitle || displayModelHeader} - ${
              displayImageLabels[selectedImageIndex] || 'Product View'
            }`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="text-xs font-mono-tabular text-slate-400 dark:text-slate-600 select-none">
            {displayModelHeader}
          </div>
        )}

        {/* Optional Top Performance / Rank Badge */}
        {rankBadge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#C86D1F] text-white text-[10px] font-mono-tabular font-bold tracking-wide shadow-sm">
            <Flame className="w-3 h-3 fill-current" />
            <span>{rankBadge}</span>
          </span>
        )}

        {/* Click for Details Prompt */}
        <span className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0D121B]/85 text-white text-[11px] font-semibold border border-white/15 backdrop-blur-xs group-hover:bg-[#0052A3] group-hover:border-[#0052A3] transition-colors">
          <span>Specs &amp; Details</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#D9822B] group-hover:text-white transition-colors" />
        </span>
      </div>

      {/* Interactive Thumbnail Gallery Strip — hidden for single-image items */}
      {new Set(displayImages.map((u) => u?.trim()).filter(Boolean)).size > 1 && (
      <div
        onClick={(e) => e.stopPropagation()}
        className={`grid ${
          displayImages.length === 6 ? 'grid-cols-6' : 'grid-cols-4'
        } gap-1.5 p-2 bg-[#F4F5F7] dark:bg-[#0B0F16] border-b border-slate-200/80 dark:border-slate-800/80`}
      >
        {displayImages.map((imgUrl, idx) => {
          const hasImage = Boolean(imgUrl && imgUrl.trim().length > 0);
          const isSelected = idx === selectedImageIndex;
          const isDefault = idx === defaultIdx && hasImage;
          const slotLabel = displayImageLabels[idx] || `View ${idx + 1}`;
          const isPanelTag = /^(A|B|C|E)-Panel$/i.test(slotLabel);
          return (
            <button
              key={idx}
              type="button"
              disabled={!hasImage}
              onClick={() => hasImage && handleThumbnailClick(idx, slotLabel)}
              title={
                !hasImage
                  ? 'Empty image slot'
                  : isDefault
                  ? `${slotLabel} (Default Display)`
                  : slotLabel
              }
              aria-label={`View ${slotLabel}`}
              className={`relative aspect-4/3 rounded overflow-hidden border transition-all bg-white dark:bg-[#11161F] ${
                !hasImage
                  ? 'border-dashed border-slate-200 dark:border-slate-800 opacity-40 cursor-default'
                  : isSelected
                  ? 'border-[#0052A3] dark:border-[#3B8BFF] ring-1 ring-[#0052A3] dark:ring-[#3B8BFF] opacity-100 cursor-pointer'
                  : 'border-slate-300 dark:border-slate-800 opacity-70 hover:opacity-100 cursor-pointer'
              }`}
            >
              {hasImage && (
                <img
                  src={imgUrl}
                  alt={`${displayModelHeader} ${slotLabel}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              )}
              {hasImage && isPanelTag && (
                <span className="absolute bottom-0 inset-x-0 bg-[#0052A3]/90 text-white text-[8px] font-mono-tabular font-bold leading-tight py-0.5 text-center truncate">
                  {slotLabel}
                </span>
              )}
              {isDefault && (
                <span
                  title="Default Display Image"
                  className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#C86D1F] text-white flex items-center justify-center shadow-xs"
                >
                  <Star className="w-2.5 h-2.5 fill-current" />
                </span>
              )}
            </button>
          );
        })}
      </div>
      )}

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5 justify-between gap-4">
        <div className="space-y-2.5">
          {/* Category & Stock Line */}
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-600 dark:text-slate-300 truncate">
              {effectiveProduct.category}
              {effectiveProduct.subcategory?.trim() ? ` · ${effectiveProduct.subcategory}` : ''}
            </span>
            <span
              className={`font-mono-tabular font-semibold shrink-0 px-2 py-0.5 rounded text-[10px] ${
                displayStockStatus.toLowerCase().includes('pre-order')
                  ? 'bg-[#C86D1F]/12 text-[#A95915] dark:bg-[#D9822B]/15 dark:text-[#E59B49]'
                  : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {displayStockStatus} ({displayStockCount})
            </span>
          </div>

          {/* Series Club Header & Model Number */}
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono-tabular text-[11px] font-bold text-[#0052A3] dark:text-[#3B8BFF] tracking-wide truncate">
              {product.seriesClubName ? (
                <span>
                  {product.seriesClubName} · <span className="text-[#0D1117] dark:text-slate-200">{displayModelHeader}</span>
                </span>
              ) : (
                <span>MODEL: {displayModelHeader}</span>
              )}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {activeAxis && (
                <span className="font-mono-tabular text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#0052A3]/10 dark:bg-[#3B8BFF]/15 text-[#0052A3] dark:text-[#3B8BFF]">
                  {activeAxis.axisLabel}
                </span>
              )}
              {hasPanelOptions && activePanelOption && (
                <span className="font-mono-tabular text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#C86D1F]/12 dark:bg-[#D9822B]/15 text-[#A95915] dark:text-[#E59B49]">
                  {activePanelOption.label}
                </span>
              )}
            </div>
          </div>

          {/* Product Title */}
          {displayTitle && (
            <h3 className="font-display text-base font-bold text-[#0D1117] dark:text-white leading-snug tracking-[-0.015em] group-hover:text-[#0052A3] dark:group-hover:text-[#3B8BFF] transition-colors">
              {displayTitle}
            </h3>
          )}

          {/* Brief Description */}
          {displayDescription && (
            <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
              {displayDescription}
            </p>
          )}

          {/* 1 Year Official Warranty Note */}
          <div className="flex items-center gap-1.5 pt-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>1 Year Official SZGH Pakistan Warranty</span>
          </div>

          {/* SERVO PURCHASE MODE — Motor + Drive Set / Motor Only / Drive Only */}
          {matchedServoDrivers.length > 0 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-2.5 p-2.5 rounded-lg bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-1.5"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                <span>Order Option:</span>
                <span className="font-mono-tabular text-[#C86D1F] dark:text-[#D9822B] font-bold">
                  {servoBundleMode === 'set'
                    ? 'Motor + Drive Set'
                    : servoBundleMode === 'motor'
                    ? 'Motor Only'
                    : 'Drive Only'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: 'set', label: 'Motor + Drive' },
                    { id: 'motor', label: 'Motor Only' },
                    { id: 'driver', label: 'Drive Only' },
                  ] as const
                ).map((mode) => {
                  const isActiveMode = servoBundleMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => handleSelectServoBundleMode(mode.id)}
                      className={`py-1.5 px-1.5 rounded-md text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer select-none ${
                        isActiveMode
                          ? 'bg-[#0052A3] text-white border border-[#0052A3] shadow-2xs'
                          : 'bg-white dark:bg-[#11161F] text-slate-700 dark:text-slate-200 border border-slate-300/90 dark:border-slate-700 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SERIES MODEL SELECTION — Voltage / Mounting Filters + Buttons or Dropdown */}
          {seriesVariants.length > 1 && !(matchedServoDrivers.length > 0 && servoBundleMode === 'driver') && (() => {
            const voltageOptions = Array.from(
              new Set(seriesVariants.map((v) => v.voltageOption).filter((x): x is string => Boolean(x)))
            );
            const activeVoltage = activeSeriesVariant?.voltageOption || voltageOptions[0] || '';
            const voltageFiltered = voltageOptions.length > 1
              ? seriesVariants.filter((v) => v.voltageOption === activeVoltage)
              : seriesVariants;

            const mountingOptions = Array.from(
              new Set(voltageFiltered.map((v) => v.mountingOption).filter((x): x is string => Boolean(x)))
            );
            const activeMounting = activeSeriesVariant?.mountingOption || mountingOptions[0] || '';
            const visibleVariants = mountingOptions.length > 1
              ? voltageFiltered.filter((v) => v.mountingOption === activeMounting)
              : voltageFiltered;

            return (
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-2.5 p-3 rounded-lg bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-2.5"
              >
                {/* Voltage Selector Buttons (when series has multiple voltages, e.g. 220V / 380V) */}
                {voltageOptions.length > 1 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                      <span>Voltage:</span>
                      <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold">
                        {activeVoltage}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {voltageOptions.map((volt) => {
                        const isActiveV = activeVoltage === volt;
                        return (
                          <button
                            key={volt}
                            type="button"
                            onClick={() => {
                              const match =
                                seriesVariants.find(
                                  (v) => v.voltageOption === volt && v.mountingOption === activeMounting
                                ) || seriesVariants.find((v) => v.voltageOption === volt);
                              if (match) setSelectedSeriesVariantId(match.id);
                            }}
                            className={`py-1.5 px-2.5 rounded-md text-[11px] font-mono-tabular font-semibold transition-colors cursor-pointer select-none ${
                              isActiveV
                                ? 'bg-[#0052A3] text-white border border-[#0052A3] shadow-2xs'
                                : 'bg-white dark:bg-[#11161F] text-slate-700 dark:text-slate-200 border border-slate-300/90 dark:border-slate-700 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                            }`}
                          >
                            {volt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Mounting Selector Buttons (for Spindle Motor sets: B5 / B3 / B35) */}
                {mountingOptions.length > 1 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                      <span>Mounting:</span>
                      <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold">
                        {activeMounting}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {mountingOptions.map((mnt) => {
                        const isActiveM = activeMounting === mnt;
                        return (
                          <button
                            key={mnt}
                            type="button"
                            onClick={() => {
                              const match = voltageFiltered.find((v) => v.mountingOption === mnt);
                              if (match) setSelectedSeriesVariantId(match.id);
                            }}
                            className={`py-1.5 px-1.5 rounded-md text-[11px] font-mono-tabular font-semibold whitespace-nowrap transition-colors cursor-pointer select-none ${
                              isActiveM
                                ? 'bg-[#0052A3] text-white border border-[#0052A3] shadow-2xs'
                                : 'bg-white dark:bg-[#11161F] text-slate-700 dark:text-slate-200 border border-slate-300/90 dark:border-slate-700 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                            }`}
                          >
                            {mnt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Model Selector: Dropdown when > 6 models, Buttons when <= 6 */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    <span className="flex items-center gap-1.5 shrink-0">
                      <Cpu className="w-3.5 h-3.5 text-[#0052A3] dark:text-[#3B8BFF]" />
                      <span>Select Model ({visibleVariants.length}):</span>
                    </span>
                    {activeSeriesVariant && (
                      <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold truncate">
                        {activeSeriesVariant.modelButtonLabel}
                      </span>
                    )}
                  </div>
                  {visibleVariants.length > 6 ? (
                    <select
                      aria-label="Select model in series"
                      value={activeSeriesVariant?.id || visibleVariants[0]?.id || ''}
                      onChange={(e) => setSelectedSeriesVariantId(e.target.value)}
                      className="w-full py-2 px-2.5 rounded-md text-xs font-mono-tabular font-semibold bg-white dark:bg-[#11161F] text-slate-800 dark:text-slate-100 border border-slate-300/90 dark:border-slate-700 focus:outline-none focus:border-[#0052A3] dark:focus:border-[#3B8BFF] cursor-pointer"
                    >
                      {visibleVariants.map((sv) => (
                        <option key={sv.id} value={sv.id}>
                          {sv.modelButtonLabel} — {sv.price > 0 ? `PKR ${sv.price.toLocaleString()}` : 'Call for Price'}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div
                      role="tablist"
                      aria-label="Select model in series"
                      className="flex flex-wrap gap-1.5 pt-0.5"
                    >
                      {visibleVariants.map((sv) => {
                        const isActiveModel = (activeSeriesVariant?.id || '') === sv.id;
                        return (
                          <button
                            key={sv.id}
                            type="button"
                            role="tab"
                            aria-selected={isActiveModel}
                            onClick={() => setSelectedSeriesVariantId(sv.id)}
                            className={`py-1.5 px-2.5 rounded-md text-[11px] font-mono-tabular font-semibold transition-colors duration-150 cursor-pointer select-none ${
                              isActiveModel
                                ? 'bg-[#0052A3] text-white border border-[#0052A3] shadow-2xs'
                                : 'bg-white dark:bg-[#11161F] text-slate-700 dark:text-slate-200 border border-slate-300/90 dark:border-slate-700 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                            }`}
                          >
                            {sv.modelButtonLabel}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {/* AXES SELECTION TABS — CNC HMI Softkey Style */}
          {axisVariants.length > 0 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-2.5 p-3 rounded-lg bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-2"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#0052A3] dark:text-[#3B8BFF]" />
                  <span>Select Axes:</span>
                </span>
                {activeAxis && (
                  <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold">
                    {activeAxis.axisLabel}
                  </span>
                )}
              </div>
              <div
                role="tablist"
                aria-label="Select number of axes"
                className="flex flex-wrap gap-1.5 pt-0.5"
              >
                {axisVariants.map((variant) => {
                  const isActiveAxis =
                    (activeAxis?.id || '') === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="tab"
                      aria-selected={isActiveAxis}
                      onClick={() => setSelectedAxisId(variant.id)}
                      className={`flex-1 min-w-[74px] py-2 px-2.5 rounded-md text-xs font-mono-tabular font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer select-none ${
                        isActiveAxis
                          ? 'bg-[#0052A3] text-white border border-[#0052A3] shadow-2xs'
                          : 'bg-white dark:bg-[#11161F] text-slate-700 dark:text-slate-200 border border-slate-300/90 dark:border-slate-700 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                      }`}
                    >
                      {variant.axisLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* PANEL SELECTION TABS (A Panel, B Panel, C Panel, E Panel) — Non-Truncating 2×2 Grid */}
          {hasPanelOptions && (
            <div
              onClick={(e) => e.stopPropagation()}
              className={`mt-2.5 p-3 rounded-lg border space-y-2 transition-colors ${
                panelSelectionError
                  ? 'bg-red-50/90 dark:bg-red-950/30 border-red-500 dark:border-red-500 ring-1 ring-red-500/40'
                  : 'bg-[#F4F5F7] dark:bg-[#0B0F16] border-slate-200/90 dark:border-slate-800/90'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <LayoutGrid className="w-3.5 h-3.5 text-[#0052A3] dark:text-[#3B8BFF]" />
                  <span>Select Panel: <span className="text-red-500">*</span></span>
                </span>
                <span
                  className={`font-mono-tabular font-bold ${
                    activePanelOption
                      ? 'text-[#0052A3] dark:text-[#3B8BFF]'
                      : panelSelectionError
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-[#C86D1F] dark:text-[#D9822B]'
                  }`}
                >
                  {activePanelOption
                    ? `${activePanelOption.label}${
                        panelPriceDelta > 0
                          ? ` (+PKR ${panelPriceDelta.toLocaleString()})`
                          : ''
                      }`
                    : 'Required'}
                </span>
              </div>
              <div
                role="tablist"
                aria-label="Select controller panel type"
                className="grid grid-cols-2 gap-1.5 pt-0.5"
              >
                {CONTROLLER_PANEL_OPTIONS.map((panelOpt) => {
                  const isActivePanel = selectedPanelId === panelOpt.id;
                  return (
                    <button
                      key={panelOpt.id}
                      type="button"
                      role="tab"
                      aria-selected={isActivePanel}
                      onClick={() => handleSelectPanel(panelOpt)}
                      className={`py-2 px-2.5 rounded-md text-xs font-mono-tabular font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer select-none ${
                        isActivePanel
                          ? 'bg-[#0052A3] text-white border border-[#0052A3] shadow-2xs'
                          : 'bg-white dark:bg-[#11161F] text-slate-700 dark:text-slate-200 border border-slate-300/90 dark:border-slate-700 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                      }`}
                    >
                      {panelOpt.shortLabel}
                    </button>
                  );
                })}
              </div>
              {panelSelectionError && (
                <div className="flex items-center gap-1.5 pt-0.5 text-[11px] font-semibold text-red-600 dark:text-red-400">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Please select a Panel (A, B, C, or E) before adding to cart</span>
                </div>
              )}
            </div>
          )}

          {/* I/O Board 2-Tab Selector */}
          {isController && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-2.5 p-3 rounded-lg bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-2"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#0052A3] dark:text-[#3B8BFF]" />
                  <span>I/O Board Option:</span>
                </span>
                {activeIOBoard && activeIOBoard.priceDelta > 0 && (
                  <span className="font-mono-tabular text-[#C86D1F] dark:text-[#D9822B] font-bold">
                    +PKR {activeIOBoard.priceDelta.toLocaleString()}
                  </span>
                )}
              </div>
              <div
                role="tablist"
                aria-label="Select I/O Board configuration"
                className="grid grid-cols-2 gap-1.5 pt-0.5"
              >
                {CONTROLLER_IO_BOARD_OPTIONS.map((opt) => {
                  const isActiveTab = selectedIOBoardId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={isActiveTab}
                      onClick={() => setSelectedIOBoardId(opt.id)}
                      className={`py-2 px-2.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer select-none ${
                        isActiveTab
                          ? 'bg-[#0052A3] text-white border border-[#0052A3] font-semibold shadow-2xs'
                          : 'bg-white dark:bg-[#11161F] text-slate-700 dark:text-slate-200 border border-slate-300/90 dark:border-slate-700 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Servo Motor 3-Tab Configuration Selector (Base / With Brake / Absolute) */}
          {servoConfigOptions.length > 0 && !(matchedServoDrivers.length > 0 && servoBundleMode === 'driver') && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-2.5 p-3 rounded-lg bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-2"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#0052A3] dark:text-[#3B8BFF]" />
                  <span>Motor Configuration:</span>
                </span>
                {activeServoConfig && (
                  <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold">
                    {activeServoConfig.shortLabel}
                  </span>
                )}
              </div>
              <div
                role="tablist"
                aria-label="Select Servo Motor configuration"
                className="grid grid-cols-3 gap-1.5 pt-0.5"
              >
                {servoConfigOptions.map((opt) => {
                  const isActiveTab =
                    (activeServoConfig?.id || 'base') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={isActiveTab}
                      onClick={() => setSelectedServoConfigId(opt.id)}
                      className={`py-2 px-2 rounded-md text-[11px] font-medium transition-colors duration-150 cursor-pointer select-none truncate ${
                        isActiveTab
                          ? 'bg-[#0052A3] text-white border border-[#0052A3] font-semibold shadow-2xs'
                          : 'bg-white dark:bg-[#11161F] text-slate-700 dark:text-slate-200 border border-slate-300/90 dark:border-slate-700 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Matched Servo Driver Selector (shown for Motor + Drive Set & Drive Only) */}
          {matchedServoDrivers.length > 0 && servoBundleMode !== 'motor' && activeMatchedDriver && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-2.5 p-3 rounded-lg bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                <span>Matched Driver:</span>
                <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold truncate">
                  {activeMatchedDriver.modelNumber}
                </span>
              </div>
              <select
                aria-label="Select Matched Servo Driver"
                value={activeMatchedDriver.id}
                onChange={(e) => setSelectedDriverId(e.target.value)}
                className="w-full py-2 px-2.5 rounded-md text-xs font-mono-tabular font-medium bg-white dark:bg-[#11161F] text-slate-800 dark:text-slate-100 border border-slate-300/90 dark:border-slate-700 focus:outline-none focus:border-[#0052A3] dark:focus:border-[#3B8BFF] cursor-pointer"
              >
                {matchedServoDrivers.map((drv) => (
                  <option key={drv.id} value={drv.id}>
                    {drv.label} — PKR {Math.round(drv.price).toLocaleString()}
                  </option>
                ))}
              </select>
              {servoBundleMode === 'set' && (
                <div className="flex items-center justify-between text-[10px] font-mono-tabular text-slate-500 dark:text-slate-400 pt-0.5">
                  <span>Motor: PKR {Math.round(motorUnitPricePKR).toLocaleString()}</span>
                  <span>+ Driver: PKR {Math.round(activeMatchedDriver.price).toLocaleString()}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Price & Dual Action Buttons (Precision Cobalt & Machined Copper) */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="pt-3.5 border-t border-slate-200/90 dark:border-slate-800/90 space-y-3"
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {basePricePKR <= 0
                ? 'Pricing'
                : matchedServoDrivers.length > 0 && activeMatchedDriver
                ? servoBundleMode === 'set'
                  ? 'Set Price (Motor + Drive)'
                  : servoBundleMode === 'driver'
                  ? `Driver Price (${activeMatchedDriver.modelNumber})`
                  : `Motor Price (${activeServoConfig?.shortLabel || 'Standard'})`
                : activeIOBoard && activeIOBoard.priceDelta > 0
                ? `Price (${hasPanelOptions && activePanelOption ? `${activePanelOption.label}, ` : ''}incl. I/O)`
                : activeServoConfig
                ? `Price (${activeServoConfig.shortLabel})`
                : hasPanelOptions && activePanelOption
                ? `Unit Price (${activePanelOption.label})`
                : 'Unit Price'}
            </span>
            <span className="text-lg font-bold font-mono-tabular tracking-tight text-[#0D1117] dark:text-white">
              {basePricePKR > 0
                ? `PKR ${effectivePricePKR.toLocaleString()}`
                : 'Call for Price'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onSelectProduct(effectiveProduct)}
              className="flex items-center justify-center h-10 px-4 rounded-md bg-[#0052A3] hover:bg-[#003F80] text-white text-xs sm:text-[13px] font-semibold tracking-wide transition-colors duration-150 cursor-pointer select-none shadow-2xs"
            >
              Details
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex items-center justify-center gap-1.5 h-10 px-4 rounded-md text-white text-xs sm:text-[13px] font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap cursor-pointer select-none shadow-2xs ${
                justAdded
                  ? 'bg-emerald-700'
                  : 'bg-[#C86D1F] hover:bg-[#A95915]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4 shrink-0" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

