import supabase from '../config/supabaseClient.js'

export const getAll = async (table) => {
  const { data, error } = await supabase.from(table).select('*')
  if (error) throw error
  return data
}

export const getById = async (table, id) => {
  const { data, error } = await supabase.from(table).select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export const create = async (table, data) => {
  const { data: result, error } = await supabase.from(table).insert([data]).select()
  if (error) throw error
  return result[0]
}

export const update = async (table, id, data) => {
  const { data: result, error } = await supabase.from(table).update(data).eq('id', id).select()
  if (error) throw error
  return result[0]
}

export const remove = async (table, id) => {
  const { error } = await supabase.from(table).delete().eq('id', id)
  if (error) throw error
  return true
}

export const getByUserId = async (table, userId) => {
  const { data, error } = await supabase.from(table).select('*').eq('user_id', userId)
  if (error) throw error
  return data
}
