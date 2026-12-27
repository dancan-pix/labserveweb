import { aVaporVolumeCalculatorSavesTimeAndCapital } from './a-vapor-volume-calculator-saves-time-and-capital';
import { agilentGcTroubleshootingGuide } from './agilent-gc-troubleshooting-guide';
import { canYouSendBackABrandNewLaboratoryInstrument } from './can-you-send-back-a-brand-new-laboratory-instrument';
import { doesYourLaboratoryInstrumentHaveGas } from './does-your-laboratory-instrument-have-gas';
import { everyLaboratoryCanBeImprovedButWontBe } from './every-laboratory-can-be-improved-but-wont-be';
import { goodChemistVsBadChemistWhichOneAreYou } from './good-chemist-vs-bad-chemist-which-one-are-you';
import { isYourLaboratoryRecessionProof } from './is-your-laboratory-recession-proof';
import { iso170255HiddenPitfalls } from './iso-17025-5-hidden-pitfalls';
import { laboratoryConsultationServices } from './laboratory-consultation-services';
import { laboratoryGrowthAndMaintainingOlderAnalyticalEquipment } from './laboratory-growth-and-maintaining-older-analytical-equipment';
import { laboratoryInstrumentContractConsideration } from './laboratory-instrument-contract-consideration';
import { laboratoryPowerQualityAndItsAffectOnAnalyticalEquipment } from './laboratory-power-quality-and-its-affect-on-analytical-equipment';
import { laboratoryProcessAutomation } from './laboratory-process-automation';
import { refurbishedLaboratoryInstruments } from './refurbished-laboratory-instruments';
import { simpleGasChromatographTroubleshootingProcedure } from './simple-gas-chromatograph-troubleshooting-procedure';
import { topLaboratorySustainabilityTrendsFor2023 } from './top-laboratory-sustainability-trends-for-2023';
import { troubleshootingAFlameIonizationDetectorFid } from './troubleshooting-a-flame-ionization-detector-fid';
import { troubleshootingAVacuumDegasserLiquidChromatography } from './troubleshooting-a-vacuum-degasser-liquid-chromatography';
import { unlockingFlexibilityAndValueOfAnalyticalInstrumentServicesAis } from './unlocking-flexibility-and-value-of-analytical-instrument-services-ais';
import { whyDoesAgilentTryToSellMe2Filaments } from './why-does-agilent-try-to-sell-me-2-filaments';
import { whyDoesYourServicePersonDoubleCheckYourWork } from './why-does-your-service-person-double-check-your-work';
import type { Article, ArticleCardData } from './types';

/** Every article, newest first. Full text: import this in server code only. */
export const articles: Article[] = [
  aVaporVolumeCalculatorSavesTimeAndCapital,
  agilentGcTroubleshootingGuide,
  canYouSendBackABrandNewLaboratoryInstrument,
  doesYourLaboratoryInstrumentHaveGas,
  everyLaboratoryCanBeImprovedButWontBe,
  goodChemistVsBadChemistWhichOneAreYou,
  isYourLaboratoryRecessionProof,
  iso170255HiddenPitfalls,
  laboratoryConsultationServices,
  laboratoryGrowthAndMaintainingOlderAnalyticalEquipment,
  laboratoryInstrumentContractConsideration,
  laboratoryPowerQualityAndItsAffectOnAnalyticalEquipment,
  laboratoryProcessAutomation,
  refurbishedLaboratoryInstruments,
  simpleGasChromatographTroubleshootingProcedure,
  topLaboratorySustainabilityTrendsFor2023,
  troubleshootingAFlameIonizationDetectorFid,
  troubleshootingAVacuumDegasserLiquidChromatography,
  unlockingFlexibilityAndValueOfAnalyticalInstrumentServicesAis,
  whyDoesAgilentTryToSellMe2Filaments,
  whyDoesYourServicePersonDoubleCheckYourWork,
].sort((a, b) => b.published.localeCompare(a.published));

export const articleHref = (slug: string) => '/resources/' + slug;

export function getArticle(slug: string) {
  return articles.find(article => article.slug === slug);
}

/** What a card or the search box needs, without sending article text to the browser. */
export function toCard(article: Article): ArticleCardData {
  return {
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    published: article.published,
    category: article.category,
    cover: article.cover,
    keywords: article.blocks
      .flatMap(block => (block.type === 'h2' ? [block.text] : []))
      .join(' '),
  };
}
