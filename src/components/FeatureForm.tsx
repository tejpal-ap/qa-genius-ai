import React from "react";
import { Form, Input, Button, Card, Typography } from "antd";
import { SendOutlined } from "@ant-design/icons/lib/icons";
import type { FeatureFormProps, FeatureFormValues } from "../types/ai";
import { validateFeatureDescription } from "../utils/promptBuilder";
import "./FeatureForm.css";
import { ErrorAlert } from "./ErrorAlert";

const { Paragraph } = Typography;
const { TextArea } = Input;

export const FeatureForm: React.FC<FeatureFormProps> = ({
  onSubmit,
  isLoading,
  error,
  onClose,
}) => {
  const [form] = Form.useForm<FeatureFormValues>();

  const handleSubmit = async (values: FeatureFormValues): Promise<void> => {
    await onSubmit(values);
  };

  const validateDescription = (
    _rule: unknown,
    value: string
  ): Promise<void> => {
    const validation = validateFeatureDescription(value);

    if (!validation.isValid) {
      // Return rejected promise with error message
      // Ant Design Form will display this message
      return Promise.reject(new Error(validation.errorMessage));
    }

    // Return resolved promise for valid input
    return Promise.resolve();
  };

  return (
    <Card title="🧪 Describe Your Feature">
      <Paragraph>
        Enter a detailed description of your feature. The AI will generate
        comprehensive test cases including positive, negative, and edge cases.
      </Paragraph>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        disabled={isLoading}
      >
        <Form.Item
          name="featureDescription"
          label="Feature Description"
          rules={[
            // {
            //   required: true,
            //   message: "Please enter a feature description",
            // },
            {
              validator: validateDescription,
            },
          ]}
        >
          <TextArea
            placeholder={`Example: User login functionality with email and password.The user should be able to:
- Enter email address
- Enter password
- Click login button
- See success message on valid credentials
- See error message on invalid credentials`}
            rows={20}
            showCount
            maxLength={5000}
          />
        </Form.Item>
        <Form.Item>
          <ErrorAlert error={error} onClose={onClose} />
        </Form.Item>
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={isLoading}
            icon={<SendOutlined />}
          >
            {isLoading ? "Generating..." : "Generate Test Cases"}
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};
