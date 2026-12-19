import * as React from 'react';
import { ScrollView, View } from 'react-native';
import {
  Alert, Avatar, Badge, Button, ButtonGroup, Card, Checkbox, Input, Modal, ProgressBar, RadioGroup, Select, Tabs, Toggle,
  Typography, color, layout, radius, shadow, space,
} from '@tourba/design-system/native';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: space[3] }}>
      <Typography size="xs" weight="semibold" color="text-quaternary" style={{ textTransform: 'uppercase' }}>{title}</Typography>
      {children}
    </View>
  );
}

/** Two fields side by side on a tablet, stacked on a phone. */
function Row({ tablet, children }: { tablet: boolean; children: React.ReactNode }) {
  if (!tablet) return <>{children}</>;
  return (
    <View style={{ flexDirection: 'row', gap: space[4], alignItems: 'flex-start' }}>
      {React.Children.map(children, (child) => <View style={{ flex: 1 }}>{child}</View>)}
    </View>
  );
}

/**
 * Every React Native component, as a farmer-record screen would use them.
 * Tablet (834 wide, the default) or phone (390 wide, open with #phone).
 */
export function Gallery() {
  const tablet = typeof window === 'undefined' || window.location.hash !== '#phone';
  const pad = tablet ? layout.paddingDesktop : layout.paddingMobile;
  const [tab, setTab] = React.useState('heirs');
  const [mode, setMode] = React.useState('new');
  const [relation, setRelation] = React.useState<string | null>('daughter');
  const [gender, setGender] = React.useState<string | null>('female');
  const [consent, setConsent] = React.useState(true);
  const [sms, setSms] = React.useState(true);
  const [confirm, setConfirm] = React.useState(false);
  const [alert, setAlert] = React.useState(true);

  return (
    <View style={{ flex: 1, alignItems: 'center', paddingVertical: space[6] }}>
      <View style={[{ width: tablet ? 834 : 390, flex: 1, backgroundColor: color['bg-secondary'], borderRadius: radius.xl, overflow: 'hidden' }, shadow.xl]}>
        <View style={{ backgroundColor: color['bg-primary'], paddingHorizontal: pad, paddingTop: space[6], gap: space[1], borderBottomWidth: 1, borderBottomColor: color['border-secondary'] }}>
          <Typography size="xs" color="text-tertiary">Fidelis Okoh-P2 · Inheritance</Typography>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography size={tablet ? 'display-sm' : 'display-xs'}>Record land change</Typography>
            {tablet && <Badge color="gray">Step 2 of 5</Badge>}
          </View>
          <Tabs style={{ marginTop: space[3], borderBottomWidth: 0 }} value={tab} onChange={setTab}
            items={[{ id: 'reason', label: 'Reason' }, { id: 'heirs', label: 'Heirs', badge: 2 }, { id: 'docs', label: 'Documents' }]} />
        </View>

        <ScrollView contentContainerStyle={{ padding: pad, gap: space[6] }}>
          {alert && (
            <Alert tone="warning" title="Heir 2 has incomplete KYC" onDismiss={() => setAlert(false)}
              actions={<Button hierarchy="link-color" size="sm">Complete KYC</Button>}>
              Add Terver Okoh's date of birth before you continue.
            </Alert>
          )}

          <Section title="Previous farmer">
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[3] }}>
                <Avatar name="Fidelis Okoh" size="lg" />
                <View style={{ flex: 1 }}>
                  <Typography weight="semibold">Fidelis Okoh</Typography>
                  <Typography size="sm" color="text-tertiary">Benue, Gboko · +234 812 654 8736</Typography>
                </View>
                <Badge color="brand">Contracted</Badge>
              </View>
            </Card>
          </Section>

          <Section title="Heir 1">
            <Card title="Ngozi Okoh" description="Daughter · new farmer" actions={<Badge color="blue" dot>New</Badge>}>
              <ButtonGroup value={mode} onChange={setMode} accessibilityLabel="Heir source"
                items={[{ value: 'existing', label: 'Existing farmer' }, { value: 'new', label: 'New farmer' }]} />
              <Row tablet={tablet}>
                <Input label="First name" required defaultValue="Ngozi" />
                <Input label="Phone number" required leadingText="+234" defaultValue="803 000 0000" keyboardType="phone-pad" />
              </Row>
              <Row tablet={tablet}>
                <Input label="Date of birth" required placeholder="DD/MM/YYYY" error="Enter the date of birth." />
                <Select label="Relationship to previous farmer" required value={relation} onChange={setRelation}
                  options={['Daughter', 'Son', 'Spouse', 'Sibling', 'Other relative'].map((r) => ({ value: r.toLowerCase(), label: r }))} />
              </Row>
              <Input label="Address" placeholder="Village or street" multiline hint="Gboko, Benue is added from the LGA." />
              <Checkbox checked={consent} onChange={setConsent}
                label="The heir consents to data processing (NDPA 2023)" hint="Required before the profile can be created." />
            </Card>
          </Section>

          <Row tablet={tablet}>
          <Section title="Choices">
            <Card>
              <Typography size="sm" weight="medium" color="text-secondary">Gender</Typography>
              <RadioGroup value={gender} onChange={setGender} accessibilityLabel="Gender"
                options={[{ value: 'female', label: 'Female' }, { value: 'male', label: 'Male' }]} />
              <Toggle value={sms} onValueChange={setSms} label="Send SMS confirmation" hint="The heir gets a copy of the record." />
              <Toggle value={false} disabled label="Share with cooperative" />
            </Card>
          </Section>

          <Section title="Status">
            <Card>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space[2] }}>
                <Badge color="success" dot>Tracked</Badge>
                <Badge color="warning" dot>To visit</Badge>
                <Badge color="error" dot>Alert</Badge>
                <Badge color="orange">Citrus</Badge>
                <Badge color="gray" type="badge">Draft</Badge>
              </View>
              <ProgressBar value={40} accessibilityLabel="Record completion" />
              <View style={{ flexDirection: 'row', gap: space[2] }}>
                <Avatar name="Ngozi Okoh" size="sm" status="online" />
                <Avatar name="Terver Okoh" size="sm" />
                <Avatar name="Grace Musa" size="sm" status="offline" />
              </View>
            </Card>
          </Section>
          </Row>

          <Section title="Buttons">
            <View style={{ gap: space[3] }}>
              {tablet ? (
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: space[3] }}>
                  <Button size="lg" hierarchy="secondary">Back</Button>
                  <Button size="lg">Continue to draw & assign</Button>
                </View>
              ) : (
                <>
                  <Button size="lg" fullWidth>Continue to draw & assign</Button>
                  <Button size="lg" hierarchy="secondary" fullWidth>Back</Button>
                </>
              )}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space[3], alignItems: 'center' }}>
                <Button hierarchy="secondary" destructive onPress={() => setConfirm(true)}>Remove heir</Button>
                <Button hierarchy="tertiary">Cancel</Button>
                <Button loading>Saving</Button>
                <Button disabled>Disabled</Button>
              </View>
            </View>
          </Section>
        </ScrollView>
      </View>

      <Modal open={confirm} onClose={() => setConfirm(false)} title="Remove Ngozi Okoh?"
        description="Her details on this record are deleted. Her farmer profile is kept."
        footer={<>
          <Button size="lg" destructive fullWidth onPress={() => setConfirm(false)}>Remove heir</Button>
          <Button size="lg" hierarchy="secondary" fullWidth onPress={() => setConfirm(false)}>Cancel</Button>
        </>} />
    </View>
  );
}
