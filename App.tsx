import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
  type BottomSheetMethods,
} from "@expo/ui/community/bottom-sheet";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type CompanyOption = {
  id: string;
  name: string;
  subtitle: string;
};

const COMPANY_OPTIONS: CompanyOption[] = [
  {
    id: "construction",
    name: "Henderson Construction Ltd",
    subtitle: "Building Site Office, 22 Canal Road, Leeds, LS11 5BQ",
  },
  {
    id: "electrical",
    name: "Henderson Electrical Services",
    subtitle: "15 Park Lane, Sheffield, S1 2ET",
  },
  {
    id: "property",
    name: "Henderson Property Management",
    subtitle: "Suite 4, Victoria House, York, YO1 7PF",
  },
];

export default function App() {
  const sheetRef = useRef<BottomSheetMethods>(null);
  const [behindTapCount, setBehindTapCount] = useState(0);
  const [selectedCompanyId, setSelectedCompanyId] = useState(
    COMPANY_OPTIONS[0].id,
  );
  const [draftCompanyId, setDraftCompanyId] = useState(COMPANY_OPTIONS[0].id);

  const selectedCompany = COMPANY_OPTIONS.find(
    (company) => company.id === selectedCompanyId,
  );

  const openSheet = () => {
    setDraftCompanyId(selectedCompanyId);
    sheetRef.current?.present();
  };

  const closeSheet = () => {
    sheetRef.current?.dismiss();
  };

  const confirmSelection = () => {
    setSelectedCompanyId(draftCompanyId);
    closeSheet();
  };

  return (
    <BottomSheetModalProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="dark" />
        <View style={styles.content}>
          <Text style={styles.eyebrow}>Expo UI Bottom Sheet Test</Text>
          <Text style={styles.heading}>Native company switcher demo</Text>
          <Text style={styles.body}>
            This is a clean Expo SDK 56 preview repro using{" "}
            <Text style={styles.bodyEmphasis}>@expo/ui/community/bottom-sheet</Text>.
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Current company</Text>
            <Text style={styles.cardTitle} testID="current-company-name">
              {selectedCompany?.name}
            </Text>
            <Text style={styles.cardSubtitle}>{selectedCompany?.subtitle}</Text>
          </View>

          <Pressable
            onPress={openSheet}
            style={styles.triggerButton}
            testID="open-company-sheet"
          >
            <Text style={styles.triggerButtonText}>Switch company</Text>
          </Pressable>

          <Pressable
            onPress={() => setBehindTapCount((count) => count + 1)}
            style={styles.behindButton}
            testID="behind-sheet-button"
          >
            <Text style={styles.behindButtonText}>
              Behind sheet tap count: {behindTapCount}
            </Text>
          </Pressable>

          <Text style={styles.note}>
            Repro: open the sheet, close it with × or Continue, then tap the
            counter. On iOS the visible sheet closes, but the counter can stop
            receiving taps because the native sheet host remains mounted.
            Dismissing via the backdrop does not reproduce the issue.
          </Text>
        </View>

        <BottomSheetModal
          ref={sheetRef}
          enablePanDownToClose
          onDismiss={() => setDraftCompanyId(selectedCompanyId)}
        >
          <BottomSheetView style={styles.sheetContent}>
            <View style={styles.sheetHeader}>
              <View style={styles.sheetHeaderText}>
                <Text style={styles.sheetTitle}>Switch business</Text>
                <Text style={styles.sheetSubtitle}>
                  Choose which company you want to view.
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={closeSheet}
                style={styles.closeButton}
                testID="close-company-sheet"
              >
                <Text style={styles.closeButtonText}>×</Text>
              </Pressable>
            </View>

            <View style={styles.optionList}>
              {COMPANY_OPTIONS.map((company) => {
                const isSelected = company.id === draftCompanyId;

                return (
                  <Pressable
                    key={company.id}
                    onPress={() => setDraftCompanyId(company.id)}
                    style={[
                      styles.optionCard,
                      isSelected && styles.optionCardSelected,
                    ]}
                    testID={`company-option-${company.id}`}
                  >
                    <View
                      style={[
                        styles.radioOuter,
                        isSelected && styles.radioOuterSelected,
                      ]}
                    >
                      {isSelected ? <View style={styles.radioInner} /> : null}
                    </View>

                    <View style={styles.optionText}>
                      <Text style={styles.optionTitle}>{company.name}</Text>
                      <Text style={styles.optionSubtitle}>
                        {company.subtitle}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              onPress={confirmSelection}
              style={styles.continueButton}
              testID="confirm-company-selection"
            >
              <Text style={styles.continueButtonText}>Continue</Text>
            </Pressable>
          </BottomSheetView>
        </BottomSheetModal>
      </SafeAreaView>
    </BottomSheetModalProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F4F6FA",
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  eyebrow: {
    color: "#5D6B82",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
    textTransform: "uppercase",
  },
  heading: {
    color: "#10233F",
    fontSize: 34,
    fontWeight: "700",
    lineHeight: 40,
    marginBottom: 12,
  },
  body: {
    color: "#5D6B82",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 28,
  },
  bodyEmphasis: {
    color: "#10233F",
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    shadowColor: "#10233F",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
  },
  cardLabel: {
    color: "#5D6B82",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    textTransform: "uppercase",
  },
  cardTitle: {
    color: "#10233F",
    fontSize: 26,
    fontWeight: "700",
    lineHeight: 32,
    marginBottom: 8,
  },
  cardSubtitle: {
    color: "#6B7B95",
    fontSize: 16,
    lineHeight: 24,
  },
  triggerButton: {
    alignItems: "center",
    backgroundColor: "#56D398",
    borderRadius: 18,
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  triggerButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  behindButton: {
    alignItems: "center",
    backgroundColor: "#10233F",
    borderRadius: 18,
    marginTop: 14,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  behindButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  note: {
    color: "#5D6B82",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 18,
  },
  sheetContent: {
    gap: 20,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 28,
  },
  sheetHeader: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sheetHeaderText: {
    flex: 1,
    paddingRight: 16,
  },
  sheetTitle: {
    color: "#10233F",
    fontSize: 32,
    fontWeight: "700",
    lineHeight: 38,
    marginBottom: 6,
  },
  sheetSubtitle: {
    color: "#6B7B95",
    fontSize: 17,
    lineHeight: 24,
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: "#EDF1F7",
    borderRadius: 22,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  closeButtonText: {
    color: "#10233F",
    fontSize: 28,
    lineHeight: 28,
    marginTop: -2,
  },
  optionList: {
    gap: 14,
  },
  optionCard: {
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E0EC",
    borderRadius: 22,
    borderWidth: 1,
    flexDirection: "row",
    gap: 16,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  optionCardSelected: {
    backgroundColor: "#F5FFFA",
    borderColor: "#56D398",
  },
  radioOuter: {
    alignItems: "center",
    borderColor: "#C5D0DF",
    borderRadius: 14,
    borderWidth: 2,
    height: 28,
    justifyContent: "center",
    marginTop: 2,
    width: 28,
  },
  radioOuterSelected: {
    borderColor: "#56D398",
  },
  radioInner: {
    backgroundColor: "#56D398",
    borderRadius: 7,
    height: 14,
    width: 14,
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
    color: "#10233F",
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 28,
    marginBottom: 6,
  },
  optionSubtitle: {
    color: "#6B7B95",
    fontSize: 16,
    lineHeight: 23,
  },
  continueButton: {
    alignItems: "center",
    backgroundColor: "#56D398",
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },
});
