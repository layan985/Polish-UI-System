"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Select } from "@/src/components/ui/Select";
import { Textarea } from "@/src/components/ui/Textarea";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableEmpty,
} from "@/src/components/ui/Table";
import { Modal } from "@/src/components/ui/Modal";
import { useToast } from "@/src/components/ui/Toast";
import { Skeleton } from "@/src/components/ui/Skeleton";
import { Container } from "@/src/components/layout/Container";
import styles from "./page.module.css";

export default function DemoPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const { showToast } = useToast();

  return (
    <div className={styles.page}>
      <Container>
        <div className={styles.header}>
          <h1 className={styles.title}>Component Showcase</h1>
          <p className={styles.subtitle}>
            Explore all available components in the Polish UI System
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Buttons</h2>
          <div className={styles.grid}>
            <div className={styles.group}>
              <h3 className={styles.groupTitle}>Variants</h3>
              <div className={styles.buttonGroup}>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </div>
            <div className={styles.group}>
              <h3 className={styles.groupTitle}>Sizes</h3>
              <div className={styles.buttonGroup}>
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>
            <div className={styles.group}>
              <h3 className={styles.groupTitle}>States</h3>
              <div className={styles.buttonGroup}>
                <Button loading>Loading</Button>
                <Button disabled>Disabled</Button>
                <Button
                  startIcon={
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8 3v10M3 8h10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  }
                >
                  With Icon
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Inputs</h2>
          <div className={styles.grid}>
            <Input label="Default Input" placeholder="Enter text..." />
            <Input
              label="With Hint"
              hint="This is a helpful hint"
              placeholder="Enter text..."
            />
            <Input
              label="With Error"
              error="This field is required"
              placeholder="Enter text..."
            />
            <Input
              label="With Prefix"
              prefix="$"
              placeholder="0.00"
            />
            <Input
              label="With Suffix"
              suffix=".com"
              placeholder="example"
            />
            <Input
              label="Disabled"
              disabled
              placeholder="Cannot edit"
            />
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Select & Textarea</h2>
          <div className={styles.grid}>
            <Select label="Select Option" hint="Choose an option">
              <option value="">Select...</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </Select>
            <Select
              label="Select with Error"
              error="Please select an option"
            >
              <option value="">Select...</option>
              <option value="1">Option 1</option>
            </Select>
            <Textarea
              label="Textarea"
              placeholder="Enter your message..."
              rows={4}
            />
            <Textarea
              label="Textarea with Hint"
              hint="Maximum 500 characters"
              placeholder="Enter your message..."
              rows={4}
            />
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Cards</h2>
          <div className={styles.grid}>
            <Card
              header={<h3 style={{ margin: 0, fontSize: "1.125rem", fontWeight: 600 }}>Card Title</h3>}
              footer={
                <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
                  <Button variant="ghost" size="sm">Cancel</Button>
                  <Button size="sm">Save</Button>
                </div>
              }
            >
              <p style={{ margin: 0, color: "var(--color-text-secondary)" }}>
                This is a card with header and footer slots. The content area
                can contain any React elements.
              </p>
            </Card>
            <Card>
              <h3 style={{ marginTop: 0, marginBottom: "0.5rem", fontSize: "1.125rem", fontWeight: 600 }}>
                Simple Card
              </h3>
              <p style={{ margin: 0, color: "var(--color-text-secondary)" }}>
                A card without header or footer, just content.
              </p>
            </Card>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Badges</h2>
          <div className={styles.badgeGroup}>
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Table</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>John Doe</TableCell>
                <TableCell>john@example.com</TableCell>
                <TableCell>Admin</TableCell>
                <TableCell>
                  <Badge variant="success">Active</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Jane Smith</TableCell>
                <TableCell>jane@example.com</TableCell>
                <TableCell>User</TableCell>
                <TableCell>
                  <Badge variant="success">Active</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Bob Johnson</TableCell>
                <TableCell>bob@example.com</TableCell>
                <TableCell>User</TableCell>
                <TableCell>
                  <Badge variant="warning">Pending</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Alice Brown</TableCell>
                <TableCell>alice@example.com</TableCell>
                <TableCell>Editor</TableCell>
                <TableCell>
                  <Badge variant="success">Active</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Charlie Wilson</TableCell>
                <TableCell>charlie@example.com</TableCell>
                <TableCell>User</TableCell>
                <TableCell>
                  <Badge variant="danger">Inactive</Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <div style={{ marginTop: "2rem" }}>
            <h3 className={styles.groupTitle}>Empty State</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableEmpty colSpan={3}>
                  No data available
                </TableEmpty>
              </TableBody>
            </Table>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Modal</h2>
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Example Modal"
            actions={
              <>
                <Button variant="ghost" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setModalOpen(false)}>Confirm</Button>
              </>
            }
          >
            <p style={{ margin: 0, color: "var(--color-text-secondary)" }}>
              This is a modal dialog. Click outside or press ESC to close.
            </p>
          </Modal>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Toast</h2>
          <div className={styles.buttonGroup}>
            <Button
              variant="primary"
              onClick={() => showToast("Operation completed successfully!", "success")}
            >
              Show Success Toast
            </Button>
            <Button
              variant="danger"
              onClick={() => showToast("Something went wrong!", "error")}
            >
              Show Error Toast
            </Button>
            <Button onClick={() => showToast("Here's some information", "info")}>
              Show Info Toast
            </Button>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Skeleton</h2>
          <div className={styles.skeletonGroup}>
            <Skeleton style={{ width: "100%", height: "1rem", marginBottom: "0.5rem" }} />
            <Skeleton style={{ width: "80%", height: "1rem", marginBottom: "0.5rem" }} />
            <Skeleton style={{ width: "60%", height: "1rem" }} />
            <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
              <Skeleton rounded style={{ width: "3rem", height: "3rem" }} />
              <Skeleton rounded style={{ width: "3rem", height: "3rem" }} />
              <Skeleton rounded style={{ width: "3rem", height: "3rem" }} />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

