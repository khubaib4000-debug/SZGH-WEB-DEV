import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  X,
  ShoppingCart,
  Check,
  ShieldCheck,
  Cpu,
  Layers,
  LayoutGrid,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ZoomIn,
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

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (
    product: ProductItem,
    quantity: number,
    selectedIOBoard?: IOBoardOption
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const seriesVariants: SeriesModelVariant[] = product?.seriesVariants || [];
  const [selectedSeriesVariantId, setSelectedSeriesVariantId] =
    useState<string>(() => {
      if (seriesVariants.length > 0 && product?.modelNumber) {
        const matched = seriesVariants.find(
          (v) =>
            v.modelNumber.toLowerCase() === product.modelNumber.toLowerCase()
        );
        if (matched) return matched.id;
      }
      return seriesVariants[0]?.id || product?.id || '';
    });

  const activeSeriesVariant: SeriesModelVariant | undefined =
    seriesVariants.length > 0
      ? seriesVariants.find((v) => v.id === selectedSeriesVariantId) ||
        seriesVariants[0]
      : undefined;

  const effectiveProduct: ProductItem | null = product
    ? activeSeriesVariant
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
      : product
    : null;

  const [selectedAxisId, setSelectedAxisId] = useState<string>(
    effectiveProduct?.axisVariants && effectiveProduct.axisVariants.length > 0
      ? effectiveProduct.axisVariants[0].id
      : effectiveProduct?.id || ''
  );
  const [selectedPanelId, setSelectedPanelId] = useState<PanelOptionId | null>(
    null
  );
  const [panelSelectionError, setPanelSelectionError] =
    useState<boolean>(false);

  const activeAxisVariant: AxisVariantOption | undefined =
    effectiveProduct?.axisVariants && effectiveProduct.axisVariants.length > 0
      ? effectiveProduct.axisVariants.find((v) => v.id === selectedAxisId) ||
        effectiveProduct.axisVariants[0]
      : undefined;

  const hasPanelOptions = Boolean(
    effectiveProduct &&
      (effectiveProduct.hasPanelOptions ||
        hasPanelOptionInProduct(effectiveProduct))
  );

  const activeAxisHasCustomImg = Boolean(
    activeAxisVariant?.images
      ?.slice(0, 4)
      .some(
        (u) =>
          u &&
          u.trim().length > 0 &&
          !u.startsWith('data:image/svg+xml')
      )
  );

  const rawEffectiveImages =
    activeAxisHasCustomImg && activeAxisVariant?.images
      ? activeAxisVariant.images
      : effectiveProduct?.images || ['', '', '', ''];

  const rawEffectiveImageLabels =
    activeAxisHasCustomImg &&
    activeAxisVariant?.imageLabels &&
    activeAxisVariant.imageLabels.length > 0
      ? activeAxisVariant.imageLabels
      : effectiveProduct?.imageLabels || [];

  const { images: effectiveImages, imageLabels: effectiveImageLabels } =
    effectiveProduct && hasPanelOptions
      ? applyPanelPicturesToGallery(
          rawEffectiveImages,
          rawEffectiveImageLabels,
          {
            modelNumber:
              effectiveProduct.baseModelNumber || effectiveProduct.modelNumber,
            baseModelNumber: effectiveProduct.baseModelNumber,
            title: effectiveProduct.title,
            description: effectiveProduct.description,
            hasPanelOptions: true,
          }
        )
      : { images: rawEffectiveImages, imageLabels: rawEffectiveImageLabels };

  const candidateDefaultIdx =
    typeof activeAxisVariant?.defaultImageIndex === 'number' &&
    activeAxisVariant.defaultImageIndex >= 0 &&
    activeAxisVariant.defaultImageIndex < effectiveImages.length
      ? activeAxisVariant.defaultImageIndex
      : effectiveProduct &&
        typeof effectiveProduct.defaultImageIndex === 'number' &&
        effectiveProduct.defaultImageIndex >= 0 &&
        effectiveProduct.defaultImageIndex < effectiveImages.length
      ? effectiveProduct.defaultImageIndex
      : 0;

  const firstNonEmptyIdx = effectiveImages.findIndex((u) => Boolean(u?.trim()));
  const defaultIdx =
    effectiveImages[candidateDefaultIdx]?.trim()
      ? candidateDefaultIdx
      : firstNonEmptyIdx !== -1
      ? firstNonEmptyIdx
      : 0;

  const [activeImageIdx, setActiveImageIdx] = useState<number>(defaultIdx);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedIOBoardId, setSelectedIOBoardId] = useState<string>(
    CONTROLLER_IO_BOARD_OPTIONS[0].id
  );
  const matchedServoDrivers = product?.matchedServoDrivers || [];
  const [selectedServoConfigId, setSelectedServoConfigId] = useState<
    'base' | 'brake' | 'absolute'
  >(effectiveProduct?.servoConfigOptions?.[0]?.id || 'base');
  const [servoBundleMode, setServoBundleMode] = useState<
    'set' | 'motor' | 'driver'
  >('set');
  const [selectedDriverId, setSelectedDriverId] = useState<string>(
    matchedServoDrivers[0]?.id || ''
  );
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);
  const [isZooming, setIsZooming] = useState<boolean>(false);

  const imageStageRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const zoomInnerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!product) return;
    const sv = product.seriesVariants || [];
    const matchedSeries =
      sv.find(
        (v) => v.modelNumber.toLowerCase() === product.modelNumber.toLowerCase()
      ) || sv[0];
    setSelectedSeriesVariantId(matchedSeries ? matchedSeries.id : product.id);
    setServoBundleMode('set');
    setSelectedDriverId(product.matchedServoDrivers?.[0]?.id || '');
  }, [product]);

  useEffect(() => {
    const initialAxis =
      effectiveProduct?.axisVariants && effectiveProduct.axisVariants.length > 0
        ? effectiveProduct.axisVariants[0]
        : undefined;
    setSelectedAxisId(
      initialAxis ? initialAxis.id : effectiveProduct?.id || ''
    );
    setSelectedPanelId(null);
    setPanelSelectionError(false);
    setSelectedServoConfigId(
      effectiveProduct?.servoConfigOptions?.[0]?.id || 'base'
    );

    const imgs =
      initialAxis?.images &&
      initialAxis.images.some((u) => u && u.trim().length > 0)
        ? initialAxis.images
        : effectiveProduct?.images || [];
    const rawNext =
      initialAxis &&
      typeof initialAxis.defaultImageIndex === 'number' &&
      initialAxis.defaultImageIndex >= 0 &&
      initialAxis.defaultImageIndex < imgs.length
        ? initialAxis.defaultImageIndex
        : effectiveProduct &&
          typeof effectiveProduct.defaultImageIndex === 'number' &&
          effectiveProduct.defaultImageIndex >= 0 &&
          effectiveProduct.defaultImageIndex < imgs.length
        ? effectiveProduct.defaultImageIndex
        : 0;
    const nonEmptyIdx = imgs.findIndex((u) => Boolean(u?.trim()));
    const nextDefault = imgs[rawNext]?.trim()
      ? rawNext
      : nonEmptyIdx !== -1
      ? nonEmptyIdx
      : 0;
    setActiveImageIdx(nextDefault);
    setQuantity(1);
    setSelectedIOBoardId(CONTROLLER_IO_BOARD_OPTIONS[0].id);
    setAddedFeedback(false);
    setIsZooming(false);
  }, [product, selectedSeriesVariantId]);

  if (!effectiveProduct) return null;

  const hasAxisTabs =
    Boolean(effectiveProduct.axisVariants) &&
    (effectiveProduct.axisVariants?.length ?? 0) > 0;
  const is1500Series = is1500SeriesController(effectiveProduct);
  const activePanelOption = selectedPanelId
    ? CONTROLLER_PANEL_OPTIONS.find((p) => p.id === selectedPanelId)
    : undefined;

  const handleSelectPanel = (
    panelOpt: (typeof CONTROLLER_PANEL_OPTIONS)[number]
  ) => {
    setSelectedPanelId(panelOpt.id);
    setPanelSelectionError(false);
    if (!is1500Series) {
      const panelImgIdx = effectiveImageLabels.findIndex(
        (lbl) => lbl?.toUpperCase() === panelOpt.tagLabel.toUpperCase()
      );
      if (panelImgIdx !== -1 && effectiveImages[panelImgIdx]?.trim()) {
        setActiveImageIdx(panelImgIdx);
      }
    }
  };

  const handleThumbnailSelect = (index: number, slotLabel: string) => {
    setActiveImageIdx(index);
    const panelMatch = slotLabel.match(/^(A|B|C|E)-Panel$/i);
    if (panelMatch) {
      setSelectedPanelId(panelMatch[1].toUpperCase() as PanelOptionId);
      setPanelSelectionError(false);
    }
  };

  const servoConfigOptions = effectiveProduct.servoConfigOptions || [];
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

  const handleSelectServoBundleMode = (mode: 'set' | 'motor' | 'driver') => {
    setServoBundleMode(mode);
    if (matchedServoDrivers.length > 0 && effectiveImages.length >= 3) {
      setActiveImageIdx(mode === 'set' ? 0 : mode === 'motor' ? 1 : 2);
    }
  };

  const effectiveModelNumber = stripPanelInfoFromText(
    effectiveProduct.baseModelNumber || effectiveProduct.modelNumber
  );
  const rawTitle =
    activeAxisVariant && activeAxisVariant.title.trim().length > 0
      ? activeAxisVariant.title
      : effectiveProduct.title;
  const rawDescription =
    activeAxisVariant && activeAxisVariant.description.trim().length > 0
      ? activeAxisVariant.description
      : effectiveProduct.description;
  const effectiveTitle = stripPanelInfoFromText(
    effectiveProduct.category === 'Controllers'
      ? stripAxisCountFromText(rawTitle)
      : rawTitle
  );
  const effectiveDescription = stripPanelInfoFromText(
    effectiveProduct.category === 'Controllers'
      ? stripAxisCountFromText(rawDescription)
      : rawDescription
  );

  const fallbackAxisOrBasePrice =
    activeAxisVariant && activeAxisVariant.price > 0
      ? activeAxisVariant.price
      : effectiveProduct.price;

  const rawActivePanelPrices =
    activeAxisVariant?.panelPrices ||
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

  const effectivePrice =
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
      : activeAxisVariant
      ? activeAxisVariant.price
      : effectiveProduct.price;
  const effectiveStockCount = activeAxisVariant
    ? activeAxisVariant.stockCount
    : effectiveProduct.stockCount;
  const effectiveStockStatus = activeAxisVariant
    ? activeAxisVariant.stockStatus
    : effectiveProduct.stockStatus;

  const isController =
    (effectiveProduct.category === 'Controllers' ||
      Boolean(effectiveProduct.hasIOBoardOption)) &&
    !isStandaloneIOBoardProduct(effectiveProduct);

  const activeIOBoard: IOBoardOption | undefined = isController
    ? CONTROLLER_IO_BOARD_OPTIONS.find((opt) => opt.id === selectedIOBoardId) ||
      CONTROLLER_IO_BOARD_OPTIONS[0]
    : undefined;

  const unitPricePKR =
    effectivePrice + (activeIOBoard ? activeIOBoard.priceDelta : 0);

  const handleAdd = () => {
    if (hasPanelOptions && !selectedPanelId) {
      setPanelSelectionError(true);
      return;
    }
    const chosenPanelLabel = activePanelOption?.label || 'A Panel';
    const panelSuffix = hasPanelOptions ? `, ${chosenPanelLabel}` : '';
    const panelIdSuffix = hasPanelOptions
      ? `-panel-${selectedPanelId || 'A'}`
      : '';

    const resolvedProductForCart: ProductItem =
      matchedServoDrivers.length > 0 && activeMatchedDriver && servoBundleMode === 'driver'
        ? {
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
          }
        : matchedServoDrivers.length > 0 && activeMatchedDriver && servoBundleMode === 'set'
        ? {
            ...effectiveProduct,
            id: `${effectiveProduct.id}-${activeServoConfig?.id || 'base'}-set-${activeMatchedDriver.id}`,
            modelNumber: `${effectiveModelNumber}${activeServoConfig ? ` (${activeServoConfig.shortLabel})` : ''} + ${activeMatchedDriver.modelNumber}`,
            title: `${effectiveTitle || effectiveModelNumber}${activeServoConfig ? ` (${activeServoConfig.shortLabel})` : ''} + ${activeMatchedDriver.modelNumber} Driver Set`,
            description: `${effectiveDescription} | Matched Driver: ${activeMatchedDriver.spec}`,
            price: motorUnitPricePKR + activeMatchedDriver.price,
            images: effectiveImages,
            defaultImageIndex: 0,
          }
        : activeServoConfig
      ? {
          ...effectiveProduct,
          id: `${effectiveProduct.id}-${activeServoConfig.id}`,
          modelNumber: `${effectiveModelNumber} (${activeServoConfig.shortLabel})`,
          title: `${effectiveTitle || effectiveModelNumber} — ${activeServoConfig.shortLabel}`,
          description: effectiveDescription,
          price: activeServoConfig.price,
          images: effectiveImages,
        }
      : activeAxisVariant
      ? {
          ...effectiveProduct,
          id: `${activeAxisVariant.id}${panelIdSuffix}`,
          modelNumber: `${effectiveModelNumber} (${activeAxisVariant.axisLabel}${panelSuffix})`,
          title: effectiveTitle || effectiveModelNumber,
          description: effectiveDescription,
          price: effectivePrice,
          stockCount: activeAxisVariant.stockCount,
          stockStatus: activeAxisVariant.stockStatus,
          images: effectiveImages,
        }
      : {
          ...effectiveProduct,
          id: `${effectiveProduct.id}${panelIdSuffix}`,
          modelNumber: hasPanelOptions
            ? `${effectiveModelNumber} (${chosenPanelLabel})`
            : effectiveModelNumber,
          title: effectiveTitle || effectiveModelNumber,
          description: effectiveDescription,
          price: effectivePrice,
          images: effectiveImages,
        };

    onAddToCart(resolvedProductForCart, quantity, activeIOBoard);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const validIndices = effectiveImages
    .map((u, idx) => (u && u.trim().length > 0 ? idx : -1))
    .filter((idx) => idx !== -1);

  const handlePrevImage = () => {
    if (validIndices.length <= 1) return;
    const pos = validIndices.indexOf(activeImageIdx);
    const prevPos = pos <= 0 ? validIndices.length - 1 : pos - 1;
    setActiveImageIdx(validIndices[prevPos]);
  };

  const handleNextImage = () => {
    if (validIndices.length <= 1) return;
    const pos = validIndices.indexOf(activeImageIdx);
    const nextPos = pos === -1 || pos === validIndices.length - 1 ? 0 : pos + 1;
    setActiveImageIdx(validIndices[nextPos]);
  };

  const activeImageSrc = effectiveImages[activeImageIdx] || '';
  const hasActiveImage = Boolean(activeImageSrc && activeImageSrc.trim().length > 0);

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasActiveImage || !imageStageRef.current) return;
    const rect = imageStageRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const relY = Math.max(0, Math.min(rect.height, e.clientY - rect.top));

    const uPct = (relX / rect.width) * 100;
    const vPct = (relY / rect.height) * 100;

    // 2.5x zoom -> lens covers 40% width x 40% height, so top-left clamps to [0%, 60%]
    const lensLeftPct = Math.max(0, Math.min(60, uPct - 20));
    const lensTopPct = Math.max(0, Math.min(60, vPct - 20));

    if (!isZooming) {
      setIsZooming(true);
    }

    if (lensRef.current) {
      lensRef.current.style.transform = `translate3d(${lensLeftPct * 2.5}%, ${
        lensTopPct * 2.5
      }%, 0)`;
    }
    if (zoomInnerRef.current) {
      zoomInnerRef.current.style.transform = `translate3d(-${lensLeftPct}%, -${lensTopPct}%, 0)`;
    }
  };

  const handleImageMouseLeave = () => {
    setIsZooming(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#070A0F]/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-5xl bg-white dark:bg-[#11161F] border-t sm:border border-slate-200/90 dark:border-slate-800/90 rounded-t-2xl sm:rounded-xl shadow-2xl overflow-hidden sm:my-8 max-h-[92dvh] sm:max-h-none flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top 2px Precision Cobalt-to-Copper Hairline */}
        <div className="h-[2px] w-full cnc-precision-bar shrink-0" />

        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-200/90 dark:border-slate-800/90 bg-[#F4F5F7] dark:bg-[#0B0F16] shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-slate-600 dark:text-slate-400 min-w-0 truncate pr-2">
            <span className="font-display font-bold text-[#0D1117] dark:text-white shrink-0">
              {effectiveProduct.category}
            </span>
            <span aria-hidden="true" className="text-slate-400">/</span>
            <span className="truncate hidden sm:inline">{effectiveProduct.subcategory}</span>
            <span aria-hidden="true" className="hidden sm:inline text-slate-400">/</span>
            <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold truncate">
              {effectiveModelNumber}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product detail view"
            className="p-1.5 rounded-md text-slate-500 hover:text-[#0D1117] dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contiguous 2-Column Purchase & Detailed Features Module */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-4 sm:p-8 overflow-y-auto flex-1">
          {/* Left Column: Main Image + Right-Side Cursor Zoom Flyout + Thumbnail Switcher + Features (6 cols) */}
          <div className="md:col-span-6 flex flex-col gap-4 sm:gap-5">
            <div className="relative">
              {/* Main Picture Stage with Cursor-Tracking Magnifier Lens */}
              <div
                ref={imageStageRef}
                onMouseEnter={handleImageMouseMove}
                onMouseMove={handleImageMouseMove}
                onMouseLeave={handleImageMouseLeave}
                className={`relative aspect-4/3 w-full rounded-xl overflow-hidden bg-gradient-to-b from-[#F4F6F9] to-white dark:from-[#0C1017] dark:to-[#11161F] border border-slate-200/90 dark:border-slate-800/90 select-none ${
                  hasActiveImage ? 'cursor-crosshair' : ''
                }`}
              >
                {hasActiveImage ? (
                  <img
                    src={activeImageSrc}
                    alt={`${effectiveTitle} - ${
                      effectiveImageLabels[activeImageIdx] || `View ${activeImageIdx + 1}`
                    }`}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-contain p-3 pointer-events-none"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-slate-400 font-mono-tabular">
                    {effectiveModelNumber}
                  </div>
                )}

                {/* Cursor-Following Magnifier Lens Box */}
                {hasActiveImage && (
                  <div
                    ref={lensRef}
                    className={`absolute top-0 left-0 w-[40%] h-[40%] rounded border-2 border-[#0052A3] dark:border-[#3B8BFF] bg-[#0052A3]/12 dark:bg-[#3B8BFF]/15 shadow-sm pointer-events-none will-change-transform ${
                      isZooming ? 'opacity-100' : 'opacity-0 hidden'
                    }`}
                  />
                )}

                {/* Prev / Next Navigation Arrows */}
                {validIndices.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      onMouseEnter={() => setIsZooming(false)}
                      onMouseMove={(e) => e.stopPropagation()}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-[#0D121B]/85 hover:bg-[#0052A3] text-white border border-white/15 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      onMouseEnter={() => setIsZooming(false)}
                      onMouseMove={(e) => e.stopPropagation()}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-[#0D121B]/85 hover:bg-[#0052A3] text-white border border-white/15 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Current View Caption & Hover Zoom Hint */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <div className="px-2.5 py-1 rounded-md bg-[#0D121B]/88 border border-white/15 text-[11px] font-mono-tabular text-slate-200 truncate">
                    View {activeImageIdx + 1}/{effectiveImages.length || 1}:{' '}
                    {effectiveImageLabels[activeImageIdx] || `View ${activeImageIdx + 1}`}
                  </div>
                  {hasActiveImage && !isZooming && (
                    <div className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0D121B]/88 border border-white/15 text-[11px] font-medium text-slate-200 shrink-0">
                      <ZoomIn className="w-3.5 h-3.5 text-[#D9822B]" />
                      <span>Hover to Zoom</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right-Side Synchronized High-Resolution Zoom View Panel */}
              {hasActiveImage && (
                <div
                  aria-hidden={!isZooming}
                  className={`hidden md:block absolute top-0 left-[calc(100%+1.5rem)] lg:left-[calc(100%+2rem)] w-full aspect-4/3 z-40 rounded-xl overflow-hidden bg-white dark:bg-[#0B0F16] border-2 border-[#0052A3] dark:border-[#3B8BFF] shadow-2xl pointer-events-none transition-opacity duration-100 ${
                    isZooming ? 'opacity-100 visible' : 'opacity-0 invisible'
                  }`}
                >
                  <div
                    ref={zoomInnerRef}
                    className="absolute top-0 left-0 w-[250%] h-[250%] max-w-none will-change-transform"
                  >
                    <img
                      src={activeImageSrc}
                      alt={`${effectiveTitle} zoomed view`}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="w-full h-full object-contain p-3"
                    />
                  </div>
                  <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#0D121B]/90 border border-white/15 text-[11px] font-mono-tabular text-white flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5 text-[#D9822B]" />
                    <span>{effectiveImageLabels[activeImageIdx] || `View ${activeImageIdx + 1}`} (2.5×)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery Selector — hidden for single-image items */}
            {new Set(effectiveImages.map((u) => u?.trim()).filter(Boolean)).size > 1 && (
            <div
              className={`grid ${
                effectiveImages.length === 6
                  ? 'grid-cols-3 sm:grid-cols-6'
                  : 'grid-cols-4'
              } gap-2`}
            >
              {effectiveImages.map((imgUrl, index) => {
                const hasImg = Boolean(imgUrl && imgUrl.trim().length > 0);
                const isActive = index === activeImageIdx && hasImg;
                const slotLabel = effectiveImageLabels[index] || `View ${index + 1}`;
                const isPanelTag = /^(A|B|C|E)-Panel$/i.test(slotLabel);
                return (
                  <button
                    key={index}
                    type="button"
                    disabled={!hasImg}
                    onClick={() => hasImg && handleThumbnailSelect(index, slotLabel)}
                    className={`flex flex-col rounded-lg overflow-hidden border text-left transition-all ${
                      !hasImg
                        ? 'border-dashed border-slate-200 dark:border-slate-800 opacity-40 cursor-default bg-white dark:bg-[#0B0F16]'
                        : isActive
                        ? 'border-[#0052A3] dark:border-[#3B8BFF] ring-2 ring-[#0052A3]/25 dark:ring-[#3B8BFF]/25 bg-[#F4F5F7] dark:bg-[#161C26] cursor-pointer'
                        : 'border-slate-200 dark:border-slate-800 opacity-75 hover:opacity-100 bg-white dark:bg-[#0B0F16] cursor-pointer'
                    }`}
                  >
                    <div className="relative aspect-4/3 w-full bg-[#F4F6F9] dark:bg-[#0C1017] overflow-hidden flex items-center justify-center">
                      {hasImg ? (
                        <img
                          src={imgUrl}
                          alt={slotLabel}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="text-[10px] font-mono-tabular text-slate-400">#{index + 1}</span>
                      )}
                      {hasImg && isPanelTag && (
                        <span className="absolute bottom-0 inset-x-0 bg-[#0052A3]/90 text-white text-[9px] font-mono-tabular font-bold leading-tight py-0.5 text-center truncate">
                          {slotLabel}
                        </span>
                      )}
                    </div>
                    <span className="px-1.5 py-1 text-[10px] font-semibold text-slate-700 dark:text-slate-300 truncate w-full">
                      {hasImg ? `${index + 1}. ${slotLabel}` : `${index + 1}. Empty`}
                    </span>
                  </button>
                );
              })}
            </div>
            )}

            {/* Detailed Product Features Section */}
            <div className="p-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-2.5">
              <h3 className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052A3] dark:text-[#3B8BFF]">
                Key Features &amp; Capabilities
              </h3>
              <ul className="space-y-2">
                {effectiveProduct.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{stripPanelInfoFromText(feat)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Detailed Description, Model Tabs, Axes Tabs, Panel Tabs, I/O Board Selector, Specs & Purchase Module (6 cols) */}
          <div className="md:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <div className="font-mono-tabular text-xs font-bold text-[#0052A3] dark:text-[#3B8BFF] flex flex-wrap items-center gap-2">
                  <span>
                    {product?.seriesClubName
                      ? `${product.seriesClubName} · MODEL: ${effectiveModelNumber}`
                      : `MODEL NO: ${effectiveModelNumber}`}
                  </span>
                  {activeAxisVariant && (
                    <span className="px-2 py-0.5 rounded bg-[#0052A3]/10 dark:bg-[#3B8BFF]/15 text-[#0052A3] dark:text-[#3B8BFF] text-[10px]">
                      {activeAxisVariant.axisLabel}
                    </span>
                  )}
                  {hasPanelOptions && activePanelOption && (
                    <span className="px-2 py-0.5 rounded bg-[#C86D1F]/12 dark:bg-[#D9822B]/15 text-[#A95915] dark:text-[#E59B49] text-[10px]">
                      {activePanelOption.label}
                    </span>
                  )}
                </div>
                <h2
                  id="modal-product-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#0D1117] dark:text-white mt-1.5 leading-tight tracking-[-0.02em]"
                >
                  {effectiveTitle}
                </h2>
              </div>

              {/* Price & 1 Year Warranty Block */}
              <div className="p-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                    Unit Price (PKR){hasPanelOptions && activePanelOption ? ` — ${activePanelOption.label}` : ''}
                  </span>
                  <span className="text-2xl font-bold font-mono-tabular tracking-tight text-[#0D1117] dark:text-white">
                    {unitPricePKR > 0
                      ? `PKR ${unitPricePKR.toLocaleString()}`
                      : 'Call for Price'}
                  </span>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span>1 Year Official Warranty</span>
                  </div>
                  <span className="font-mono-tabular text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mt-0.5">
                    {effectiveStockStatus} ({effectiveStockCount} available)
                  </span>
                </div>
              </div>

              {/* Detailed Product Description */}
              <div>
                <h3 className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-1">
                  Technical Overview
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {effectiveDescription}
                </p>
              </div>

              {/* Servo Purchase Mode — Motor + Drive Set / Motor Only / Drive Only */}
              {matchedServoDrivers.length > 0 && (
                <div className="p-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span>Order Option:</span>
                    <span className="font-mono-tabular text-[#C86D1F] dark:text-[#D9822B] font-bold">
                      {servoBundleMode === 'set'
                        ? 'Motor + Drive Set'
                        : servoBundleMode === 'motor'
                        ? 'Motor Only'
                        : 'Drive Only'}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'set', label: 'Motor + Drive Set' },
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
                          className={`py-2 px-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer select-none ${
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

              {/* Series Model Selection — Voltage / Mounting Filters + Buttons or Dropdown */}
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
                  <div className="p-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-3">
                    {voltageOptions.length > 1 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                          <span>Select Voltage:</span>
                          <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold">
                            {activeVoltage}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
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
                                className={`py-2 px-3 rounded-md text-xs font-mono-tabular font-semibold transition-colors cursor-pointer select-none ${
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

                    {mountingOptions.length > 1 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                          <span>Select Mounting:</span>
                          <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold">
                            {activeMounting}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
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
                                className={`py-2 px-2 rounded-md text-xs font-mono-tabular font-semibold whitespace-nowrap transition-colors cursor-pointer select-none ${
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

                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                        <span className="flex items-center gap-2 shrink-0">
                          <Cpu className="w-4 h-4 text-[#0052A3] dark:text-[#3B8BFF]" />
                          <span>Select Model ({visibleVariants.length}):</span>
                        </span>
                        <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold truncate">
                          {activeSeriesVariant?.modelNumber}
                        </span>
                      </div>
                      {visibleVariants.length > 6 ? (
                        <select
                          aria-label="Select model in series"
                          value={activeSeriesVariant?.id || visibleVariants[0]?.id || ''}
                          onChange={(e) => setSelectedSeriesVariantId(e.target.value)}
                          className="w-full py-2.5 px-3 rounded-md text-xs font-mono-tabular font-semibold bg-white dark:bg-[#11161F] text-slate-800 dark:text-slate-100 border border-slate-300/90 dark:border-slate-700 focus:outline-none focus:border-[#0052A3] dark:focus:border-[#3B8BFF] cursor-pointer"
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
                          className="flex flex-wrap gap-2"
                        >
                          {visibleVariants.map((sv) => {
                            const isSelected = activeSeriesVariant?.id === sv.id;
                            return (
                              <button
                                key={sv.id}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                onClick={() => setSelectedSeriesVariantId(sv.id)}
                                className={`py-2 px-3 rounded-md text-xs font-mono-tabular font-semibold transition-colors duration-150 cursor-pointer select-none ${
                                  isSelected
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

              {/* Axes Selection Tabs */}
              {hasAxisTabs && effectiveProduct.axisVariants && (
                <div className="p-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#0052A3] dark:text-[#3B8BFF]" />
                      <span>Select Axes:</span>
                    </span>
                    <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold">
                      {activeAxisVariant?.axisLabel}
                    </span>
                  </div>
                  <div
                    role="tablist"
                    aria-label="Select controller axes configuration"
                    className="grid grid-cols-3 sm:grid-cols-4 gap-2"
                  >
                    {effectiveProduct.axisVariants.map((variant) => {
                      const isSelected = activeAxisVariant?.id === variant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setSelectedAxisId(variant.id)}
                          className={`py-2 px-3 rounded-md text-xs font-mono-tabular font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer select-none ${
                            isSelected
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

              {/* Panel Selection Tabs (A Panel, B Panel, C Panel, E Panel) */}
              {hasPanelOptions && (
                <div
                  className={`p-4 rounded-xl border space-y-3 transition-colors ${
                    panelSelectionError
                      ? 'bg-red-50/90 dark:bg-red-950/30 border-red-500 dark:border-red-500 ring-1 ring-red-500/40'
                      : 'bg-[#F4F5F7] dark:bg-[#0B0F16] border-slate-200/90 dark:border-slate-800/90'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-[#0052A3] dark:text-[#3B8BFF]" />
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
                        : 'Required — Select A, B, C or E'}
                    </span>
                  </div>
                  <div
                    role="tablist"
                    aria-label="Select controller panel type"
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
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
                          className={`py-2 px-3 rounded-md text-xs font-mono-tabular font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer select-none ${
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
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Please select a Panel (A, B, C, or E) before adding to cart</span>
                    </div>
                  )}
                </div>
              )}

              {/* I/O Board 2-Tab Selector */}
              {isController && (
                <div className="p-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#0052A3] dark:text-[#3B8BFF]" />
                      <span>I/O Board Configuration:</span>
                    </span>
                    <span className="font-mono-tabular text-[#C86D1F] dark:text-[#D9822B] font-bold">
                      {activeIOBoard && activeIOBoard.priceDelta > 0
                        ? `+PKR ${activeIOBoard.priceDelta.toLocaleString()}`
                        : 'Standard Included'}
                    </span>
                  </div>
                  <div
                    role="tablist"
                    aria-label="Select I/O Board configuration"
                    className="grid grid-cols-2 gap-2"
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
                          className={`py-2 px-3 rounded-md text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer select-none ${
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
                <div className="p-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#0052A3] dark:text-[#3B8BFF]" />
                      <span>Select Motor Configuration:</span>
                    </span>
                    {activeServoConfig && (
                      <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold">
                        {activeServoConfig.shortLabel} — PKR{' '}
                        {activeServoConfig.price.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div
                    role="tablist"
                    aria-label="Select Servo Motor configuration"
                    className="grid grid-cols-3 gap-2"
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
                          className={`py-2 px-3 rounded-md text-xs font-medium transition-colors duration-150 cursor-pointer select-none ${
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
                <div className="p-4 rounded-xl bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/90 dark:border-slate-800/90 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span>Select Matched Servo Driver:</span>
                    <span className="font-mono-tabular text-[#0052A3] dark:text-[#3B8BFF] font-bold">
                      {activeMatchedDriver.modelNumber} — PKR {Math.round(activeMatchedDriver.price).toLocaleString()}
                    </span>
                  </div>
                  <select
                    aria-label="Select Matched Servo Driver"
                    value={activeMatchedDriver.id}
                    onChange={(e) => setSelectedDriverId(e.target.value)}
                    className="w-full py-2.5 px-3 rounded-md text-xs font-mono-tabular font-medium bg-white dark:bg-[#11161F] text-slate-800 dark:text-slate-100 border border-slate-300/90 dark:border-slate-700 focus:outline-none focus:border-[#0052A3] dark:focus:border-[#3B8BFF] cursor-pointer"
                  >
                    {matchedServoDrivers.map((drv) => (
                      <option key={drv.id} value={drv.id}>
                        {drv.label} — PKR {Math.round(drv.price).toLocaleString()}
                      </option>
                    ))}
                  </select>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {activeMatchedDriver.spec}
                  </div>
                  {servoBundleMode === 'set' && (
                    <div className="flex items-center justify-between text-[11px] font-mono-tabular font-semibold text-slate-700 dark:text-slate-300 pt-1 border-t border-slate-200/80 dark:border-slate-800/80">
                      <span>Motor: PKR {Math.round(motorUnitPricePKR).toLocaleString()}</span>
                      <span>+ Driver: PKR {Math.round(activeMatchedDriver.price).toLocaleString()}</span>
                      <span className="text-[#0052A3] dark:text-[#3B8BFF]">
                        Set: PKR {Math.round(motorUnitPricePKR + activeMatchedDriver.price).toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Technical Specifications Table */}
              <div>
                <h3 className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-2">
                  Technical Specifications
                </h3>
                <div className="border border-slate-200/90 dark:border-slate-800/90 rounded-xl overflow-hidden divide-y divide-slate-200/80 dark:divide-slate-800/80 text-xs">
                  {effectiveProduct.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className={`grid grid-cols-12 px-3.5 py-2.5 ${
                        idx % 2 === 0
                          ? 'bg-white dark:bg-[#11161F]'
                          : 'bg-[#F4F5F7]/70 dark:bg-[#0B0F16]/80'
                      }`}
                    >
                      <span className="col-span-5 text-slate-500 dark:text-slate-400 font-medium">
                        {spec.label}
                      </span>
                      <span className="col-span-7 font-mono-tabular text-[#0D1117] dark:text-slate-100 font-semibold text-right">
                        {spec.label === 'Model Number'
                          ? effectiveModelNumber
                          : stripPanelInfoFromText(spec.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity Stepper & Primary Add to Cart CTA */}
            <div className="pt-4 border-t border-slate-200/90 dark:border-slate-800/90 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-300/90 dark:border-slate-700 rounded-md bg-white dark:bg-[#0B0F16] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2.5 text-slate-700 dark:text-slate-200 hover:bg-[#ECEFF3] dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 font-mono-tabular text-sm font-bold text-[#0D1117] dark:text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2.5 text-slate-700 dark:text-slate-200 hover:bg-[#ECEFF3] dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-5 rounded-md text-sm font-semibold tracking-wide text-white transition-colors duration-150 cursor-pointer select-none shadow-sm ${
                    addedFeedback
                      ? 'bg-emerald-700'
                      : 'bg-[#C86D1F] hover:bg-[#A95915]'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added {quantity} to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      <span>
                        Add to Cart —{' '}
                        {unitPricePKR > 0
                          ? `PKR ${(unitPricePKR * quantity).toLocaleString()}`
                          : 'Request Quote'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

