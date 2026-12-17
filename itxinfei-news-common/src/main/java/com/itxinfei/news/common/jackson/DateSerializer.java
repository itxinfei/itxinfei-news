package com.itxinfei.news.common.jackson;

import tools.jackson.core.JacksonException;
import tools.jackson.core.JsonGenerator;
import tools.jackson.databind.SerializationContext;
import tools.jackson.databind.ValueSerializer;

import java.util.Date;

/**
 * 用于处理日期序列化输�?
 */
public class DateSerializer extends ValueSerializer<Object> {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(DateSerializer.class);

    public void serialize(Object value, JsonGenerator jsonGenerator, SerializationContext serializers) throws JacksonException {
        try {
            if (value != null) {
                jsonGenerator.writeNumber(((Date) value).getTime());
                return;
            }
        } catch (Exception e) {
            log.error("DateSerializer 日期序列化失败", e);
        }
        serializers.writeValue(jsonGenerator, value);
    }
}
